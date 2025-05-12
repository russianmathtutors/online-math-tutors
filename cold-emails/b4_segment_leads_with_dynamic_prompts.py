
import pandas as pd
import re
import openai
import argparse
import os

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
            temperature=0.7
        )
        return response.choices[0].message.content.strip()
    except Exception as e:
        return f"ERROR: {e}"

def generate_sniper_line(row, variant):
    school = row['school_name']
    website = row['website']
    if variant == 'v3':
        prompt = f"Write a pain-focused cold email opening line for a school administrator that highlights what their school might be missing in terms of tech/STEM programs. Use a question format. The school is: {school}. Website: {website}."
    elif variant == 'v6':
        prompt = f"Write a cold email opening line for a school with strong STEM focus. Compliment their tech-forward curriculum or innovation focus. The school is: {school}. Website: {website}."
    elif variant == 'russian_math':
        prompt = f"Write a cold email opening line praising an elementary school's approach to foundational learning or student support. The school is: {school}. Website: {website}."
    else:
        return ""

    line = call_gpt(prompt)
    return apply_all_fixes(line)

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", required=True)
    parser.add_argument("--max-rows", type=int, default=None)
    args = parser.parse_args()

    df = pd.read_csv(args.input)
    df.fillna("", inplace=True)

    v3, v6, russian_math, universities, mass = [], [], [], [], []

    for i, row in df.iterrows():
        if args.max_rows and i >= args.max_rows:
            break

        school = row.get('school_name', '')
        email = row.get('email', '')
        level = row.get('grade_level', '').lower()
        is_university = 'university' in school.lower() or 'college' in school.lower()
        is_elem = any(k in level for k in ['elementary', 'primary'])
        is_middle_high = any(k in level for k in ['middle', 'high'])

        if is_university:
            universities.append(row)
        elif is_elem:
            line = generate_sniper_line(row, 'russian_math')
            row['First Line Alternate'] = line
            russian_math.append(row)
        elif 'stem' in row.get('website', '').lower():
            line = generate_sniper_line(row, 'v6')
            row['First Line Alternate'] = line
            v6.append(row)
        elif is_middle_high:
            line = generate_sniper_line(row, 'v3')
            row['First Line Alternate'] = line
            v3.append(row)
        else:
            mass.append(row)

    pd.DataFrame(v3).to_csv("b4_v3_personalized.csv", index=False)
    pd.DataFrame(v6).to_csv("b4_v6_personalized.csv", index=False)
    pd.DataFrame(russian_math).to_csv("b4_russian_math.csv", index=False)
    pd.DataFrame(universities).to_csv("b4_universities.csv", index=False)
    pd.DataFrame(mass).to_csv("b4_mass_leads.csv", index=False)

if __name__ == "__main__":
    main()
