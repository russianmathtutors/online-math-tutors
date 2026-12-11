
import pandas as pd

def segment_all_schools(input_csv, output_prefix):
    df = pd.read_csv(input_csv)

    df['domain'] = df['Email'].str.extract(r'@(.+)$') if 'Email' in df.columns else df.get('domain', '').fillna('')
    df['Company_clean'] = df['Company'].fillna("").str.lower()

    def label_segment(row):
        name = row['Company_clean']
        domain = str(row.get('domain', '')).lower()

        # Exclude obvious non-school leads
        if any(x in name for x in ['kumon', 'mathnasium', 'sylvan', 'tutoring']) or any(x in domain for x in ['kumon', 'mathnasium']):
            return 'exclude'

        # Charter schools
        if 'charter' in name or 'charter' in domain:
            return 'charter'

        # Private school indicators
        private_keywords = [
            "academy", "prep", "preparatory", "independent", "day school", 
            "catholic", "christian", "lutheran", "montessori", "yeshiva", "jesuit"
        ]
        public_exclusions = [
            "school district", "isd", "usd", "unified", "county", "public school", "community schools"
        ]
        if any(k in name for k in private_keywords) and not any(x in name for x in public_exclusions):
            return 'private'

        # Public school indicators
        if any(x in name for x in ['school district', 'unified', 'isd', 'usd', 'county', 'public school']) or any(p in domain for p in ['k12.', '.edu', '.us']):
            return 'public'

        return 'unknown'

    def is_religious(row):
        name = row['Company_clean']
        return any(x in name for x in ['catholic', 'christian', 'lutheran', 'jesuit', 'faith', 'baptist', 'yeshiva'])

    df['segment'] = df.apply(label_segment, axis=1)
    df['religious'] = df.apply(is_religious, axis=1)

    # Save by segment
    for segment in df['segment'].unique():
        df[df['segment'] == segment].to_csv(f"{output_prefix}_{segment}.csv", index=False)

    # Save religious subset
    df[df['religious'] == True].to_csv(f"{output_prefix}_religious.csv", index=False)

if __name__ == "__main__":
    import sys
    if len(sys.argv) != 3:
        print("Usage: python segment_all_schools.py <input_csv> <output_prefix>")
    else:
        segment_all_schools(sys.argv[1], sys.argv[2])
