import pandas as pd

def enhanced_segment_school_leads(input_csv, output_prefix="segmented"):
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

        if any(p in domain for p in ['k12.', '.isd.', '.publicschools.', '.edu']):
            if 'charter' in company or 'private' in company:
                return 'charter_or_private'
            return 'public'

        if 'charter' in company or 'private' in company or 'academy' in company:
            return 'charter_or_private'

        return 'unknown'

    df['segment'] = df.apply(label_school, axis=1)

    df[df['segment'] == 'public'].to_csv(f"{output_prefix}_public.csv", index=False)
    df[df['segment'] == 'charter_or_private'].to_csv(f"{output_prefix}_charter.csv", index=False)
    df[df['segment'] == 'exclude'].to_csv(f"{output_prefix}_excluded.csv", index=False)
    df[df['segment'] == 'unknown'].to_csv(f"{output_prefix}_unknown.csv", index=False)

    print("Segmentation complete. Files saved:")
    print(f"{output_prefix}_public.csv")
    print(f"{output_prefix}_charter.csv")
    print(f"{output_prefix}_excluded.csv")
    print(f"{output_prefix}_unknown.csv")

