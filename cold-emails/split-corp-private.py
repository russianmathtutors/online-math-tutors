import pandas as pd
import csv

# First, let's count the actual rows in the file
row_count = 0
with open('allbrevocontacts011725.csv', 'r', encoding='utf-8') as f:
    row_count = sum(1 for line in f)
print(f"Raw line count in file: {row_count}")

try:
    # Load the CSV file
    df = pd.read_csv('allbrevocontacts011725.csv', on_bad_lines='warn')
    print(f"Pandas detected rows: {len(df)}")
    
    # List of common personal email domains
    personal_domains = [
        'gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'aol.com', 
        'icloud.com', 'protonmail.com', 'mail.com', 'zoho.com', 'yandex.com',
        'gmx.com', 'live.com', 'msn.com', 'me.com', 'comcast.net', 'verizon.net',
        'cox.net', 'att.net', 'sbcglobal.net', 'earthlink.net', 'mac.com'
    ]

    # Function to determine if an email is personal domain
    def is_personal_email(email):
        if pd.isna(email):
            return False
        
        try:
            domain = email.split('@')[1].lower()
            return domain in personal_domains or domain.endswith('.edu')
        except:
            return False

    # Function to check if any IS_ column is YES
    def has_is_yes(row):
        for col in row.index:
            if col.startswith('IS_') and row[col] == 'YES':
                return True
        return False
    
    # Function to check if name is all caps or missing
    def has_valid_name(row):
        # Convert to string and check if not empty
        firstname = str(row['FIRSTNAME']) if not pd.isna(row['FIRSTNAME']) else ''
        lastname = str(row['LASTNAME']) if not pd.isna(row['LASTNAME']) else ''
        
        # Check if either name is all caps
        all_caps_first = firstname.isupper() and len(firstname) > 1
        all_caps_last = lastname.isupper() and len(lastname) > 1
        
        # Check if both names are missing
        both_missing = (firstname == '' or firstname.lower() == 'nan') and (lastname == '' or lastname.lower() == 'nan')
        
        # Return True if names are valid (not all caps and not both missing)
        return not (all_caps_first or all_caps_last or both_missing)

    # Create necessary columns
    df['is_personal_domain'] = df['EMAIL'].apply(is_personal_email)
    df['has_is_yes'] = df.apply(has_is_yes, axis=1)
    df['has_valid_name'] = df.apply(has_valid_name, axis=1)
    
    # Convert SCORE to numeric, handling any non-numeric values
    df['SCORE'] = pd.to_numeric(df['SCORE'], errors='coerce').fillna(0)
    
    # Apply the correct criteria:
    # Personal: (Either personal domain OR "YES" in any IS_ column OR SCORE > 0 OR REGISTERED_ON_RMT = "YES") AND has valid name
    df['is_personal'] = (
        (df['is_personal_domain'] | 
        df['has_is_yes'] | 
        (df['SCORE'] > 0) | 
        (df['REGISTERED_ON_RMT'] == 'YES'))
        & df['has_valid_name']
    )
    
    # Corporate: Not personal but has email
    df['is_corporate'] = ~df['is_personal'] & ~df['EMAIL'].isna()

    # Split into separate dataframes
    personal_emails = df[df['is_personal']]
    corporate_emails = df[df['is_corporate']]
    excluded = df[~df['is_personal'] & ~df['is_corporate']]

    # Remove the temporary columns
    personal_emails = personal_emails.drop(['is_personal_domain', 'has_is_yes', 'has_valid_name', 'is_personal', 'is_corporate'], axis=1)
    corporate_emails = corporate_emails.drop(['is_personal_domain', 'has_is_yes', 'has_valid_name', 'is_personal', 'is_corporate'], axis=1)

    # Export to CSV
    personal_emails.to_csv('personal_emails.csv', index=False)
    corporate_emails.to_csv('corporate_emails.csv', index=False)
    
    # Optionally export excluded contacts
    excluded.to_csv('excluded_emails.csv', index=False)

    # Print summary
    print(f"Total contacts processed: {len(df)}")
    print(f"Personal emails: {len(personal_emails)}")
    print(f"Corporate emails: {len(corporate_emails)}")
    print(f"Excluded (no valid name or email): {len(excluded)}")

except Exception as e:
    print(f"Error processing file: {e}")
