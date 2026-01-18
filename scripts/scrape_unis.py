import requests
from bs4 import BeautifulSoup
import json

def get_universities():
    url = "https://www.unirank.org/in/a-z/"
    headers = {'User-Agent': 'Mozilla/5.0'}
    response = requests.get(url, headers=headers)
    soup = BeautifulSoup(response.text, 'html.parser')
    
    unis = []
    # Find all table rows or links in the specific container
    for link in soup.find_all('a', href=True):
        if '/uni/' in link['href'] and link.text.strip():
            unis.append({
                "name": link.text.strip(),
                "slug": link['href'].split('/')[-2]
            })
    
    # Remove duplicates
    seen = set()
    unique_unis = []
    for u in unis:
        if u['name'] not in seen:
            unique_unis.append(u)
            seen.add(u['name'])
            
    return unique_unis

if __name__ == "__main__":
    universities = get_universities()
    print(f"Found {len(universities)} universities.")
    with open('universities.json', 'w') as f:
        json.dump(universities, f, indent=2)
