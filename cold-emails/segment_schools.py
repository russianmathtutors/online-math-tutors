
import pandas as pd

def enhanced_segment_and_save(input_csv, output_prefix="segmented"):
    df = pd.read_csv(input_csv)

    if 'Email' in df.columns:
        df['domain'] = df['Email'].str.extract(r'@(.+)$')
    elif 'domain' not in df.columns:
        raise ValueError("CSV must contain an 'Email' or 'domain' column")

    def label_school(row):
        domain = row.get('domain', '').lower()
        company = row.get('Company', '').lower() if 'Company' in row else ''

        if any(skip in domain for skip in ['montessori', 'kumon', 'mathnasium']):
            return 'exclude'

        if 'charter' in company or 'charter' in domain:
            return 'charter'

        if any(word in company for word in ['private', 'academy', 'prep', 'preparatory', 'school']) and 'public' not in company:
            return 'private'

        if any(p in domain for p in ['k12.', '.isd.', '.publicschools.', '.edu']):
            return 'public'

        return 'unknown'

    def detect_religious(row):
        company = row.get('Company', '').lower()
        if any(word in company for word in ['catholic', 'christian', 'lutheran', 'jesuit', 'faith', 'baptist', 'religious']):
            return True
        return False

    df['segment'] = df.apply(label_school, axis=1)
    df['religious'] = df.apply(detect_religious, axis=1)

    segments = df['segment'].unique()
    for segment in segments:
        filename = f"{output_prefix}_{segment}.csv"
        df[df['segment'] == segment].to_csv(filename, index=False)

    religious_filename = f"{output_prefix}_religious.csv"
    df[df['religious'] == True].to_csv(religious_filename, index=False)

if __name__ == "__main__":
    import sys
    if len(sys.argv) < 2:
        print("Usage: python segment_schools.py <input_csv_file> [output_prefix]")
    else:
        input_csv = sys.argv[1]
        output_prefix = sys.argv[2] if len(sys.argv) > 2 else input_csv.replace(".csv", "")
        enhanced_segment_and_save(input_csv, output_prefix)
