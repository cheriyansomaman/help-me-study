import json
import re

def clean_name(name):
    # Remove things like "(Id: ...)"
    return re.sub(r'\(Id: [^\)]+\)', '', name).strip().split(',')[0].strip()

def process_data():
    with open('universities.json', 'r') as f:
        unirank_unis = json.load(f)
    
    with open('colleges_full.json', 'r') as f:
        raw_colleges = json.load(f)
        
    structure = {}
    
    # Map raw colleges to their universities
    for item in raw_colleges:
        uni_name_raw = item.get('university', '')
        college_name_raw = item.get('college', '')
        
        if not uni_name_raw or not college_name_raw:
            continue
            
        uni_name = clean_name(uni_name_raw)
        college_name = clean_name(college_name_raw)
        
        if uni_name not in structure:
            structure[uni_name] = []
        
        structure[uni_name].append(college_name)
    
    # Now try to match with unirank list and prioritize those
    final_data = []
    
    # Use unirank list as the base to ensure we follow the user's specific request
    unirank_names = [u['name'] for u in unirank_unis]
    
    # Also include others from the college list that might not be in unirank
    all_uni_names = sorted(list(set(unirank_names) | set(structure.keys())))
    
    for uni in all_uni_names:
        colleges_list = structure.get(uni, [])
        # Only include universities that have colleges or are in the unirank list
        if colleges_list or uni in unirank_names:
            final_data.append({
                "university": uni,
                "colleges": sorted(list(set(colleges_list)))[:50] # Limit to 50 for app performance
            })
            
    with open('academic_data.json', 'w') as f:
        json.dump(final_data, f, indent=2)

if __name__ == "__main__":
    process_data()
