
import pandas as pd
import re
import argparse
from pathlib import Path

def fix_grammar(text):
    text = re.sub(r'\bDoes Your school misses\b', 'Does your school miss', text)
    text = re.sub(r'\bDoes Your school\b', 'Does your school', text)
    text = re.sub(r'\bIs ([a-zA-Z ]+) seems\b', r'Does \\1 seem', text)
    text = re.sub(r'\bIs ([a-zA-Z ]+) mentions\b', r'Does \\1 mention', text)
    text = re.sub(r'\bIs ([a-zA-Z ]+) mention\b', r'Does \\1 mention', text)
    return text

def fix_encoding(text):
    replacements = {
        "‚Äî": "-",
        "â€”": "-",
        "â€“": "-",
        "â€œ": '"',
        "â€": '"',
        "â€˜": "'",
        "â€™": "'",
        "Ã©": "é",
    }
    for wrong, correct in replacements.items():
        text = text.replace(wrong, correct)
    return text

def capitalize_school_names(text):
    text = re.sub(r'\bIs ([a-z])', lambda m: f"Is {m.group(1).upper()}", text)
    text = re.sub(r'\bDoes ([a-z])', lambda m: f"Does {m.group(1).upper()}", text)
    return text

def clean_text(text):
    if pd.isna(text):
        return text
    text = fix_encoding(text)
    text = fix_grammar(text)
    text = capitalize_school_names(text)
    return text.strip()

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("input_file", help="Path to the V3 CSV file")
    parser.add_argument("output_file", help="Path to save the cleaned file")
    args = parser.parse_args()

    df = pd.read_csv(args.input_file)
    df['PersonalLine'] = df['PersonalLine'].apply(clean_text)
    df.to_csv(args.output_file, index=False)
    print(f"✅ Cleaned file saved to: {args.output_file}")

if __name__ == "__main__":
    main()
