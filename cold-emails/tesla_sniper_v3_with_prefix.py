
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

    if text and not text.endswith((".", "?", "!")):
        text += "."

    patterns = [
        (r"\bDoes\s+Your\s+\w+\s+misses\b", "Does your school miss"),
        (r"\bIs\s+noticed\b", "I noticed"),
        (r"\bDid\s+(there's|a\s+gap|[A-Z][a-z]+)\b", r"Is \1"),
        (r"\bIs\s+[A-Z][a-z]+.*?\s+is\b", lambda m: m.group(0).replace(" is", "", 1)),
        (r"(?<!\w)\s*-\s*", "—"),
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

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", required=True, help="Input CSV file")
    parser.add_argument("--max-rows", type=int, default=None, help="Limit number of rows to process")
    parser.add_argument("--reset-checkpoint", action="store_true", help="Reset checkpoint to start from top")
    parser.add_argument("--prefix", type=str, default=None, help="Override output file prefix")

    args = parser.parse_args()

    input_file = args.input
    base_prefix = args.prefix or os.path.basename(input_file).split(".")[0]

    checkpoint_file = f"{base_prefix}_checkpoint.txt"
    output_file = f"{base_prefix}_resniped.csv"

    start_row = 0
    if not args.reset_checkpoint and os.path.exists(checkpoint_file):
        with open(checkpoint_file, "r") as f:
            start_row = int(f.read().strip() or 0)

    with open(input_file, newline='', encoding="utf-8") as csvfile:
        reader = list(csv.DictReader(csvfile))
        headers = reader[0].keys()

    total = len(reader)
    end_row = min(start_row + args.max_rows, total) if args.max_rows else total
    processed_this_run = 0

    with open(output_file, "w", newline='', encoding="utf-8") as outfile:
        writer = csv.DictWriter(outfile, fieldnames=headers)
        writer.writeheader()

        for i, row in enumerate(reader):
            if i < start_row:
                writer.writerow(row)
                continue
            print(f"🔫 Sniping row {i+1}/{total}...")

            row["PersonalLine"] = process_row(row)
            writer.writerow(row)
            processed_this_run += 1

            if processed_this_run % 10 == 0:
                print(f"✅ Processed {processed_this_run} rows in this run...")

            if i + 1 >= end_row:
                break

    with open(checkpoint_file, "w") as f:
        f.write(str(end_row))

    print(f"✅ Done. Sniped {processed_this_run} rows to {output_file}")

if __name__ == "__main__":
    main()
