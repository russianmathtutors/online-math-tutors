from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
import time
import csv

# ====== CONFIGURATION ======
username = "winn.ersworld"
password = "jUrYj96Z5sfh1dQ"
hashtag = "dentist"
output_file = f"{hashtag}_users.csv"
num_scrolls = 5  # How many times to scroll to load more posts

# ====== SETUP BROWSER ======
driver = webdriver.Chrome()  # Make sure chromedriver is in the same folder
driver.get("https://www.instagram.com/accounts/login/")
time.sleep(5)

# ====== LOGIN ======
user_input = driver.find_element(By.NAME, "username")
pass_input = driver.find_element(By.NAME, "password")
user_input.send_keys(username)
pass_input.send_keys(password)
pass_input.send_keys(Keys.RETURN)
time.sleep(7)

# ====== SEARCH HASHTAG ======
driver.get(f"https://www.instagram.com/explore/tags/{hashtag}/")
time.sleep(5)

# ====== SCROLL TO LOAD POSTS ======
for _ in range(num_scrolls):
    driver.execute_script("window.scrollTo(0, document.body.scrollHeight);")
    time.sleep(3)

# ====== SCRAPE PROFILE LINKS ======
post_links = driver.find_elements(By.XPATH, '//a[contains(@href, "/p/")]')
post_urls = [link.get_attribute("href") for link in post_links]

profile_urls = []

print(f"🔍 Found {len(post_urls)} posts. Opening each...")

for post_url in post_urls:
    try:
        driver.get(post_url)
        time.sleep(3)
        profile = driver.find_element(By.XPATH, '//header//a').get_attribute("href")
        if profile not in profile_urls:
            profile_urls.append(profile)
    except Exception as e:
        print("Error:", e)
        continue

# ====== SAVE TO CSV ======
with open(output_file, "w", newline='', encoding="utf-8") as file:
    writer = csv.writer(file)
    writer.writerow(["Profile URL"])
    for url in profile_urls:
        writer.writerow([url])

print(f"✅ Done! {len(profile_urls)} unique profiles saved to {output_file}")

driver.quit()
