import requests

api_key = 'VfYrhpvvIeodCMmP8lKHrXgIxnZBhyqk'
url = f'https://financialmodelingprep.com/api/v3/stock/list?apikey={api_key}'

print("📡 Fetching data...")
response = requests.get(url)
print(f"Status code: {response.status_code}")

try:
    stocks = response.json()
    print(f"Total stocks returned: {len(stocks)}")
    
    nse_companies = [stock for stock in stocks if stock['symbol'].endswith('.NS')]
    bse_companies = [stock for stock in stocks if stock['symbol'].endswith('.BSE')]
    
    print(f"\n🇮🇳 Total Indian companies:")
    print(f"NSE listed: {len(nse_companies)}")
    print(f"BSE listed: {len(bse_companies)}")
    
except Exception as e:
    print(f"Error processing response: {e}")
    print(f"Response content: {response.text[:500]}...")