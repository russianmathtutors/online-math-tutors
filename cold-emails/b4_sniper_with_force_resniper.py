
import pandas as pd
import re
import openai
import argparse
import os

CHECKPOINT_FILE = "b4_checkpoint.txt"

openai.api_key = os.getenv("OPENAI_API_KEY")

def is_question_start(text):
    return bool(re.match(r'^(Who|What|Where|When|Why|How|Is|Does|Do|Did|Can|Could|Should|Would|Are|Am|Will|Shall)\b', text.strip(), re.IGNORECASE))

def sanitize_encoding(text):
    return (text.replace("â€”", " — ")
                .replace("â€“", " — ")
                .replace("‚Äî", " — ")
                .replace("â€™", "'")
                .replace("â€œ", '"')
                .replace("â€", '"')
                .replace("â€", '"')
                .replace("√¢¬Ä¬î", " — "))

def clean_double_caps(text):
    return re.sub(r'\b([A-Z])\1([a-z]+)\b', r'\1\2', text)

def fix_grammar_verb(text):
    return re.sub(r'\b(Does|Do) ([A-Z][a-zA-Z\s]+?)\s+suggests\b', r'\1 \2 suggest', text)

def fix_punctuation(text):
    if text.endswith(".") and is_question_start(text):
        return text[:-1] + "?"
    return text

def apply_all_fixes(text):
    text = sanitize_encoding(text)
    text = clean_double_caps(text)
    text = fix_grammar_verb(text)
    text = fix_punctuation(text)
    return text

def call_gpt(prompt, model="gpt-4o"):
    try:
        response = openai.chat.completions.create(
            model=model,
            messages=[
                {"role": "system", "content": "You are a direct response education copywriter who writes cold email opening lines."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.6
        )
        return response.choices[0].message.content.strip()
    except Exception as e:
        return f"ERROR: {e}"

def generate_sniper_line(row, variant):
    school = row['school_name']
    website = row['website']
    if variant == 'v3':
        prompt = (
            f"Write a single, grammatically correct cold email opening line for a school administrator. "
            f"Highlight a specific weakness in the school’s public-facing tech/STEM programs. "
            f"Do not compliment. Use a realistic tone. Avoid vague or generic claims. No repetition. "
            f"Make it sound like a real human wrote it, not a robot. "
            f"End with either a proper question or a period. "
            f"Do not use awkward phrasing like 'Does your school lacks'. Do not hallucinate or invent features.\n\n"
            f"School name: {school}\nWebsite: {website}"
        )
    elif variant == 'v6':
        prompt = f"Write a cold email opening line for a school with strong STEM focus. Compliment their tech-forward curriculum or innovation focus. The school is: {school}. Website: {website}."
    elif variant == 'russian_math':
        prompt = f"Write a cold email opening line praising an elementary school's approach to foundational learning or student support. The school is: {school}. Website: {website}."
    else:
        return ""

    line = call_gpt(prompt)
    return apply_all_fixes(line)

def infer_segment(row):
    school = row.get('school_name', '').lower()
    website = row.get('website', '').lower()
    email = row.get('email', '').lower()

    if any(term in school for term in ['university', 'college']) or website.endswith('.edu'):
        return 'university'
    elif any(term in school for term in ['elementary', 'primary']) or any(term in website for term in ['elementary', 'primary']):
        return 'russian_math'
    elif 'stem' in website or 'engineering' in website:
        return 'v6'
    elif any(term in school for term in ['middle', 'high', 'secondary', 'prep', 'academy', 'charter', 'district']) or '.k12.' in email:
        return 'v3'
    return 'mass'

def get_start_row(reset=False):
    if reset or not os.path.exists(CHECKPOINT_FILE):
        return 0
    with open(CHECKPOINT_FILE, 'r') as f:
        return int(f.read().strip() or 0)

def update_checkpoint(row_index):
    with open(CHECKPOINT_FILE, 'w') as f:
        f.write(str(row_index))

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", required=True)
    parser.add_argument("--max-rows", type=int, default=None)
    parser.add_argument("--reset-checkpoint", action="store_true")
    parser.add_argument("--skip-existing", action="store_true", help="Skip leads that already have a sniper line")
    args = parser.parse_args()

    df = pd.read_csv(args.input)
    df.fillna("", inplace=True)

    start = get_start_row(args.reset_checkpoint)
    v3, v6, russian_math, universities, mass = [], [], [], [], []

    processed_this_run = 0
    for i in range(start, len(df)):
        if args.max_rows and processed_this_run >= args.max_rows:
            break

        row = df.iloc[i]
        segment = infer_segment(row)

        regenerate = not args.skip_existing or not row.get("First Line Alternate")

        if segment == 'university':
            universities.append(row)
        elif segment == 'russian_math':
            if regenerate:
                row['First Line Alternate'] = generate_sniper_line(row, 'russian_math')
            russian_math.append(row)
        elif segment == 'v6':
            if regenerate:
                row['First Line Alternate'] = generate_sniper_line(row, 'v6')
            v6.append(row)
        elif segment == 'v3':
            if regenerate:
                row['First Line Alternate'] = generate_sniper_line(row, 'v3')
            v3.append(row)
        else:
            mass.append(row)

        processed_this_run += 1
        update_checkpoint(i + 1)

    pd.DataFrame(v3).to_csv("b4_v3_personalized.csv", index=False)
    pd.DataFrame(v6).to_csv("b4_v6_personalized.csv", index=False)
    pd.DataFrame(russian_math).to_csv("b4_russian_math.csv", index=False)
    pd.DataFrame(universities).to_csv("b4_universities.csv", index=False)
    pd.DataFrame(mass).to_csv("b4_mass_leads.csv", index=False)

    print(f"✅ Done. Output file stats:")
    print(f"v3: {len(v3)}")
    print(f"v6: {len(v6)}")
    print(f"russian_math: {len(russian_math)}")
    print(f"universities: {len(universities)}")
    print(f"mass: {len(mass)}")
    print(f"total processed: {processed_this_run}")

if __name__ == "__main__":
    main()
