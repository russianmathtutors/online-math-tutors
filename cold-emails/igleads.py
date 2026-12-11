import time
import csv
import os
import sys
import random
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import undetected_chromedriver as uc

username = "winn.ersworld"
password = "jUrYj96Z5sfh1dQ"

if len(sys.argv) < 2:
    print("Usage: python igleads.py [hashtag] [cycles]")
    sys.exit(1)

hashtag = sys.argv[1].lstrip('#')
cycles = int(sys.argv[2]) if len(sys.argv) > 2 else 5
output_file = f"{hashtag}_users.csv"

all_profiles = set()

for cycle in range(cycles):
    print(f"\n=== Cycle {cycle+1} ===")
    options = uc.ChromeOptions()
    # options.add_argument("--headless=new")
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")
    options.add_argument("--window-size=1920,1080")
    chrome_path = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    driver = uc.Chrome(options=options, browser_executable_path=chrome_path)
    wait = WebDriverWait(driver, 10)

    driver.execute_cdp_cmd("Page.addScriptToEvaluateOnNewDocument", {
        "source": """
        Object.defineProperty(navigator, 'webdriver', {
          get: () => undefined
        })
        """
    })

    # LOGIN
    driver.get("https://www.instagram.com/accounts/login/")
    wait.until(EC.presence_of_element_located((By.NAME, "username")))
    driver.find_element(By.NAME, "username").send_keys(username)
    driver.find_element(By.NAME, "password").send_keys(password)
    driver.find_element(By.NAME, "password").send_keys(Keys.RETURN)
    time.sleep(random.uniform(6, 10))

    # GO TO HASHTAG PAGE
    driver.get(f"https://www.instagram.com/explore/tags/{hashtag}/")
    time.sleep(random.uniform(4, 8))

    # NO SCROLLING

    # EXTRACT PROFILE LINKS
    post_links = driver.find_elements(By.XPATH, '//a[contains(@href, "/p/")]')
    post_urls = [link.get_attribute("href") for link in post_links]
    print(f"Found {len(post_urls)} posts.")

    for idx, post_url in enumerate(post_urls):
        try:
            driver.get(post_url)
            profile_elem = wait.until(EC.presence_of_element_located(
                (By.XPATH, '//main//a[starts-with(@href, "/") and not(contains(@href,"/p/"))]')
            ))
            profile = profile_elem.get_attribute("href")
            if profile:
                all_profiles.add(profile)
            time.sleep(random.uniform(0.8, 2.0))
        except Exception as e:
            continue

    # LOG OUT
    try:
        driver.get("https://www.instagram.com/")
        time.sleep(2)
        profile_icon = wait.until(EC.presence_of_element_located(
            (By.XPATH, '//span[@data-testid="user-avatar"]')))
        profile_icon.click()
        time.sleep(1)
        logout_btn = wait.until(EC.presence_of_element_located(
            (By.XPATH, '//div[text()="Log Out" or text()="Log out"]')))
        logout_btn.click()
        time.sleep(2)
    except Exception as e:
        print("Logout failed or not needed:", e)

    driver.quit()
    print(f"Cycle {cycle+1} done. Total unique profiles so far: {len(all_profiles)}")

# SAVE UNIQUE PROFILES
with open(output_file, "w", newline='', encoding="utf-8") as file:
    writer = csv.writer(file)
    writer.writerow(["Profile URL"])
    for url in sorted(all_profiles):
        writer.writerow([url])

print(f"\n✅ Done! {len(all_profiles)} unique profiles saved to {output_file}")