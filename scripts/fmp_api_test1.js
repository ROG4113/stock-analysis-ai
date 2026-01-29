const fetch = require('node-fetch'); // or use global fetch if Node 18+

const apiKey = 'VfYrhpvvIeodCMmP8lKHrXgIxnZBhyqk';
const url = `https://financialmodelingprep.com/api/v3/stock/list?apikey=${apiKey}`;

console.log("👋 Script started");

// async function countIndianCompanies() {
//   console.log("📡 Fetching stock list...");

//   try {
//     const response = await fetch(url);
//     console.log(`✅ HTTP Status: ${response.status}`);

//     if (!response.ok) {
//       throw new Error(`HTTP error! Status: ${response.status}`);
//     }

//     const stocks = await response.json();

//     const indianCompanies = stocks.filter(
//       stock => stock.exchange === 'NSE' || stock.exchange === 'BSE'
//     );

//     console.log(`🇮🇳 Total Indian companies listed: ${indianCompanies.length}`);
//   } catch (error) {
//     console.error('❌ Error fetching data:', error);
//   }
// }

// countIndianCompanies();

