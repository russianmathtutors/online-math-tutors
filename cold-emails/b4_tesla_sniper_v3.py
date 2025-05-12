
import csv
import argparse
import openai
import os
import time
import re

openai.api_key = os.getenv("OPENAI_API_KEY")

def call_openai(prompt, max_retries=3):
    for _ in range(max_retries):
        try:
            response = openai.ChatCompletion.create(
                model="gpt-4o",
                messages=[
                    {"role": "system", "content": "You are a direct response copywriter who crafts brutally honest, attention-grabbing cold email openers for school administrators. Focus on exposing pain points, not complimenting strengths."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.6
            )
            return response['choices'][0]['message']['content'].strip()
        except Exception as e:
            time.sleep(1)
    return ""

def clean_sniper_line(text):
    if not text:
        return ""
    text = re.sub(r"[“”]", '"', text)
    text = re.sub(r"[‘’]", "'", text)
    text = text.replace("–", "—").replace("â€”", "—").replace("‚Äî", "—")
    text = re.sub(r"\n", " ", text).strip()
    text = re.sub(r"\s+", " ", text)

    # Ensure one sentence, proper punctuation
    if text and not text.endswith("?") and not text.endswith(".") and not text.endswith("!"):
        if re.search(r"\?$", text):
            pass
        elif "?" in text:
            text = text if text.endswith("?") else text + "?"
        else:
            text += "."

    # Fix broken grammar structures
    patterns = [
        (r"Does\s+Your\s+\w+\s+misses", "Does your school miss"),
        (r"Is\s+noticed", "I noticed"),
        (r"Did\s+(there's|a\s+gap|[A-Z][a-z]+)", r"Is "),
        (r"Is\s+[A-Z][a-z]+.*?\s+is", lambda m: m.group(0).replace(" is", "", 1)),
        (r"(?<!\w)\s*-\s*", "—"),  # Replace hyphen between words with em-dash
    ]
    for pattern, repl in patterns:
        text = re.sub(pattern, repl, text)

    return text.strip()

def process_row(row):
    company = row.get("Company") or row.get("Company Name for Emails") or ""
    website = row.get("Website") or ""
    location = row.get("City") or ""

    prompt = (
        f"Write a 1-sentence cold email opening that targets the lack of standout tech/STEM programs or digital innovation at {company}. "
        f"Don't compliment them. Find a pain point. Use question format when possible. "
        f"The school is in {location}. The website is {website}. Avoid weak claims, fluff, and generalities."
    )
    raw_line = call_openai(prompt)
    return clean_sniper_line(raw_line)

def run_sniper(input_file, max_rows=None, reset_checkpoint=False):
    checkpoint_file = input_file.replace(".csv", "_checkpoint.txt")
    output_file = input_file.replace(".csv", "_resniped.csv")

    start_row = 0
    if not reset_checkpoint and os.path.exists(checkpoint_file):
        with open(checkpoint_file, "r") as f:
            start_row = int(f.read().strip() or 0)

    with open(input_file, newline='', encoding="utf-8") as csvfile:
        reader = list(csv.DictReader(csvfile))
        headers = reader[0].keys()

    total = len(reader)
    end_row = min(start_row + max_rows, total) if max_rows else total
    processed_this_run = 0

    with open(output_file, "w", newline='', encoding="utf-8") as outfile:
        writer = csv.DictWriter(outfile, fieldnames=headers)
        writer.writeheader()

        for i, row in enumerate(reader):
            if i < start_row:
                writer.writerow(row)
                continue
            row["PersonalLine"] = process_row(row)
            writer.writerow(row)
            processed_this_run += 1

            if processed_this_run % 10 == 0:
                print(f"Processed {processed_this_run} in this run...")

            if i + 1 >= end_row:
                break

    with open(checkpoint_file, "w") as f:
        f.write(str(end_row))

    print(f"✅ Done. Sniped {processed_this_run} rows.")
