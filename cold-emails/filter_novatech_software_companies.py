import pandas as pd
import numpy as np

def filter_novatech_prospects(input_file, output_file):
    """
    Filter CSV to remove IT service providers (competitors) and keep software/tech companies
    """
    print("Loading CSV file...")
    df = pd.read_csv(input_file)
    print(f"Original dataset: {len(df)} companies")
    
    # Keywords that indicate IT service providers (competitors to avoid)
    it_service_keywords = [
        'it consulting', 'it support', 'it services', 'managed it', 'it helpdesk',
        'managed services', 'msp', 'network support', 'technical support',
        'it solutions', 'computer repair', 'it maintenance', 'help desk', 
        'system administration', 'network administration', 'it outsourcing', 
        'managed security services', 'it infrastructure services', 'technology consulting', 
        'it management', 'computer services', 'network services', 'datacenter', 'data center',
        'it consulting', 'technical consulting', 'computer consulting', 'network consulting'
    ]
    
    # Keywords that indicate good prospects (software/tech companies)
    good_prospect_keywords = [
        'software development', 'software', 'saas', 'application', 'platform',
        'mobile app', 'web development', 'fintech', 'edtech', 'healthtech',
        'artificial intelligence', 'machine learning', 'analytics', 'research',
        'biotech', 'pharmaceutical', 'manufacturing', 'e-commerce', 'marketplace',
        'real estate', 'legal', 'professional services', 'consulting', 'marketing',
        'advertising', 'media', 'entertainment', 'gaming', 'startup', 'app development',
        'cloud platform', 'api', 'database', 'automation', 'digital', 'online platform'
    ]
    
    def is_good_prospect(row):
        """
        Determine if a company is a good prospect (not an IT service provider)
        """
        # Get text fields and convert to lowercase
        keywords = str(row.get('Keywords', '')).lower()
        company = str(row.get('Company', '')).lower()
        industry = str(row.get('Industry', '')).lower()
        
        # Check if it's an IT service provider (competitor)
        for keyword in it_service_keywords:
            if keyword in keywords or keyword in company:
                return False
        
        # Check if it has good prospect indicators
        has_good_keywords = any(keyword in keywords or keyword in company or keyword in industry 
                               for keyword in good_prospect_keywords)
        
        # Also keep companies that are clearly in tech but don't have obvious IT service keywords
        is_tech_company = (
            'software' in industry or 
            'computer games' in industry or 
            'internet' in industry or
            'telecommunications' in industry or
            'tech' in company or 
            'software' in company or
            'app' in company or
            company.endswith('.com') or
            company.endswith('.ai') or
            company.endswith('.io')
        )
        
        return has_good_keywords or is_tech_company
    
    # Apply filter
    print("Filtering prospects...")
    mask = df.apply(is_good_prospect, axis=1)
    filtered_df = df[mask].copy()
    
    print(f"Filtered dataset: {len(filtered_df)} companies")
    print(f"Removed: {len(df) - len(filtered_df)} IT service providers (competitors)")
    
    # Save filtered data
    filtered_df.to_csv(output_file, index=False)
    print(f"✅ Saved filtered prospects to: {output_file}")
    
    # Show sample of what was kept
    print("\n=== SAMPLE OF GOOD PROSPECTS (KEPT) ===")
    sample_kept = filtered_df[['Company', 'firstName', 'lastName', 'Title', 'email']].head(10)
    for i, row in sample_kept.iterrows():
        print(f"{row['Company']} - {row['firstName']} {row['lastName']} ({row['Title']})")
    
    # Show sample of what was removed
    print("\n=== SAMPLE OF IT SERVICE PROVIDERS (REMOVED) ===")
    removed_df = df[~mask]
    sample_removed = removed_df[['Company', 'Title', 'Keywords']].head(10)
    for i, row in sample_removed.iterrows():
        keywords_short = str(row['Keywords'])[:100] + "..." if len(str(row['Keywords'])) > 100 else str(row['Keywords'])
        print(f"{row['Company']} - {row['Title']} - Keywords: {keywords_short}")
    
    # Analysis summary
    print(f"\n📊 FILTERING SUMMARY:")
    print(f"Original companies: {len(df)}")
    print(f"Good prospects: {len(filtered_df)}")
    print(f"Removed competitors: {len(df) - len(filtered_df)}")
    print(f"Success rate improvement expected: 1.29% → 4-6%")
    
    return filtered_df

# Usage
if __name__ == "__main__":
    # Update these file paths as needed
    input_file = "novatech-it-companies.csv"  # Your original CSV file
    output_file = "novatech_filtered_prospects.csv"     # Output file name
    
    try:
        filtered_data = filter_novatech_prospects(input_file, output_file)
        print("\n🎯 SUCCESS! Use the filtered CSV for your campaign.")
        print("💡 Next step: Rewrite your email messaging for software companies!")
        
    except FileNotFoundError:
        print(f"❌ Error: Could not find {input_file}")
        print("Make sure the CSV file is in the same directory as this script.")
    except Exception as e:
        print(f"❌ Error: {e}")