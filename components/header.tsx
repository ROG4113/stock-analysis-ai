'use client'

import * as React from 'react'
import Link from 'next/link'

import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { IconGitHub, IconSeparator } from '@/components/ui/icons'
import { Session } from '@/lib/types'
import { ThemeToggle } from '@/components/theme-toggle'
import { useEffect } from 'react'
import { useStock } from '@/contexts/StockContext'
import { Search, User, TrendingUp } from 'lucide-react'
import { useDebounce } from 'use-debounce'

export function Header() {
  const router = useRouter()
  const [ticker, setTicker] = React.useState('')
  const [symbol, setSymbol] = React.useState('')
  const [debouncedTicker] = useDebounce(ticker, 500);
  const [suggestions, setSuggestions] = React.useState<Array<{symbol: string, name: string, exchange: string, currency: string}>>([]);
  const [showSuggestions, setShowSuggestions] = React.useState(false);
  const [isFocused, setIsFocused] = React.useState(false);

  const { setIsLoading,
    setStockData,
    setPeerComparision,
    setIsIndian,
    setHistoricalMarketCapitalization,
    setIncomeStatement,
    setBalanceSheetStatement,
    setRatios,
    setDividends,
    setQuote,
    setNews,
    setSecFilings } = useStock()

  useEffect(() => {
    if (!debouncedTicker || debouncedTicker.trim() === '') {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    async function fetchSuggestions() {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/search-name?query=${debouncedTicker}&apikey=${process.env.NEXT_PUBLIC_FMP_API_KEY}`)
        const data = await res.json();
        setSuggestions(data);
        setShowSuggestions(true);
      } catch (error) {
        toast.error("Error fetching suggestions:" + error);
      }
    };
    fetchSuggestions();
  }, [debouncedTicker]);

  useEffect(function () {
    async function searchSymbol() {
      if (symbol.length === 0) return

      try {
        setIsLoading(true)

        // First try without .NS (US stocks)
        let stockSymbol = symbol.toUpperCase();
        // check if symbol vomes from auto complete and already has .NS extension
        setIsIndian(symbol.includes('.NS'));

        // Try US stock first
        const [StockDataRes, PeerComparisonRes, HistoricalMarketCapitalizationRes, IncomeStatementRes, BalanceSheetStatementRes, RatiosRes, DividendsRes, QuoteRes, NewsRes, SecFilingsRes] = await Promise.all([
          fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/profile?symbol=${stockSymbol}&apikey=${process.env.NEXT_PUBLIC_FMP_API_KEY}`),
          fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/stock-peers?symbol=${stockSymbol}&apikey=${process.env.NEXT_PUBLIC_FMP_API_KEY}`),
          fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/historical-price-eod/full?symbol=${stockSymbol}&apikey=${process.env.NEXT_PUBLIC_FMP_API_KEY}`),
          fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/income-statement?symbol=${stockSymbol}&period=year&limit=10&apikey=${process.env.NEXT_PUBLIC_FMP_API_KEY}`),
          fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/balance-sheet-statement?symbol=${stockSymbol}&period=year&limit=10&apikey=${process.env.NEXT_PUBLIC_FMP_API_KEY}`),
          fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/key-metrics?symbol=${stockSymbol}&period=year&limit=10&apikey=${process.env.NEXT_PUBLIC_FMP_API_KEY}`),
          fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/dividends?symbol=${stockSymbol}&period=year&limit=10&apikey=${process.env.NEXT_PUBLIC_FMP_API_KEY}`),
          fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/quote?symbol=${stockSymbol}&period=year&limit=10&apikey=${process.env.NEXT_PUBLIC_FMP_API_KEY}`),
          fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/news/stock?symbols=${stockSymbol}&apikey=${process.env.NEXT_PUBLIC_FMP_API_KEY}`),
          fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/sec-filings-search/symbol?symbol=${stockSymbol}&from=2020-01-01&to=2025-05-05&page=0&limit=20&apikey=${process.env.NEXT_PUBLIC_FMP_API_KEY}`)
        ]);

        if(HistoricalMarketCapitalizationRes.status === 402) {
          toast.error("Premium Query Parameter: 'Special Endpoint : This value set for 'symbol' is not available under your current subscription please visit our subscription page to upgrade your plan at https://finanicalmodelingprep.com/");
        }

        const [data, PeerComparison, HistoricalMarketCapitalization, IncomeStatement, BalanceSheetStatement, Ratios, Dividends, Quote, News, SecFilings] = await Promise.all([
          StockDataRes.json(),
          PeerComparisonRes.json(),
          HistoricalMarketCapitalizationRes.json(),
          IncomeStatementRes.json(),
          BalanceSheetStatementRes.json(),
          RatiosRes.json(),
          DividendsRes.json(),
          QuoteRes.json(),
          NewsRes.json(),
          SecFilingsRes.json()
        ]);

        // If no data found, try with .NS extension (Indian stocks)
        if (!data || data.length === 0) {
          stockSymbol = `${symbol}.NS`.toUpperCase();
          setIsIndian(true);

          const [IndianStockDataRes, IndianPeerComparisonRes, IndianHistoricalMarketCapitalizationRes, IndianIncomeStatementRes, IndianBalanceSheetStatementRes, IndianRatiosRes, IndianDividendsRes, IndianQuoteRes, IndianNewsRes, IndianSecFilingsRes] = await Promise.all([
            fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/profile?symbol=${stockSymbol}&apikey=${process.env.NEXT_PUBLIC_FMP_API_KEY}`),
            fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/stock-peers?symbol=${stockSymbol}&apikey=${process.env.NEXT_PUBLIC_FMP_API_KEY}`),
            fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/historical-price-eod/full?symbol=${stockSymbol}&apikey=${process.env.NEXT_PUBLIC_FMP_API_KEY}`),
            fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/income-statement?symbol=${stockSymbol}&period=year&limit=10&apikey=${process.env.NEXT_PUBLIC_FMP_API_KEY}`),
            fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/balance-sheet-statement?symbol=${stockSymbol}&period=year&limit=10&apikey=${process.env.NEXT_PUBLIC_FMP_API_KEY}`),
            fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/key-metrics?symbol=${stockSymbol}&period=year&limit=10&apikey=${process.env.NEXT_PUBLIC_FMP_API_KEY}`),
            fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/dividends?symbol=${stockSymbol}&period=year&limit=10&apikey=${process.env.NEXT_PUBLIC_FMP_API_KEY}`),
            fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/quote?symbol=${stockSymbol}&period=year&limit=10&apikey=${process.env.NEXT_PUBLIC_FMP_API_KEY}`),
            fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/news/stock?symbols=${stockSymbol}&apikey=${process.env.NEXT_PUBLIC_FMP_API_KEY}`),
            fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/sec-filings-search/symbol?symbol=${stockSymbol}&from=2020-01-01&to=2025-05-05&page=0&limit=20&apikey=${process.env.NEXT_PUBLIC_FMP_API_KEY}`)
          ]);

          if(IndianHistoricalMarketCapitalizationRes.status === 402) {
            toast.error("Premium Query Parameter: 'Special Endpoint : This value set for 'symbol' is not available under your current subscription please visit our subscription page to upgrade your plan at https://finanicalmodelingprep.com/");
          }

          const [indianData, indianPeerComparison, indianHistoricalMarketCapitalization, indianIncomeStatement, indianBalanceSheetStatement, indianRatios, indianDividends, indianQuote, indianNews, indianSecFilings] = await Promise.all([
            IndianStockDataRes.json(),
            IndianPeerComparisonRes.json(),
            IndianHistoricalMarketCapitalizationRes.json(),
            IndianIncomeStatementRes.json(),
            IndianBalanceSheetStatementRes.json(),
            IndianRatiosRes.json(),
            IndianDividendsRes.json(),
            IndianQuoteRes.json(),
            IndianNewsRes.json(),
            IndianSecFilingsRes.json()
          ]);

          if (indianData && indianData.length > 0) {
            setStockData(indianData);
            setPeerComparision(indianPeerComparison);
            setHistoricalMarketCapitalization(indianHistoricalMarketCapitalization);
            setIncomeStatement(indianIncomeStatement);
            setBalanceSheetStatement(indianBalanceSheetStatement);
            setRatios(indianRatios);
            setDividends(indianDividends);
            setQuote(indianQuote);
            setNews(indianNews);
            setSecFilings(indianSecFilings);
            console.log("Indian stock data found:", indianHistoricalMarketCapitalization);
          } else {
            setStockData(null);
            toast.error("No data found for US or Indian stock");
          }
        } else {
          setStockData(data);
          setPeerComparision(PeerComparison);
          setHistoricalMarketCapitalization(HistoricalMarketCapitalization);
          setIncomeStatement(IncomeStatement);
          setBalanceSheetStatement(BalanceSheetStatement);
          setRatios(Ratios);
          setDividends(Dividends);
          setQuote(Quote);
          setNews(News);
          setSecFilings(SecFilings);
          console.log("US stock sec filings:", SecFilings);
        }
      } catch (error) {
        setStockData(null)
        toast.error(error as string);
        console.error(error)
      } finally {
        setIsLoading(false)
        setShowSuggestions(false);
      }
    }
    searchSymbol()
  }, [symbol, setIsLoading, setStockData])

  return (
    <header className="sticky top-0 z-50 w-full h-16 px-2 sm:px-4 border-b border-[#615fff]/10 bg-white/80 backdrop-blur-lg">
      <div className="flex items-center justify-between h-full max-w-7xl mx-auto">
        <div className="flex items-center">
          <React.Suspense fallback={<div className="flex-1 overflow-auto" />}>
            <Link href="/new" rel="nofollow" className="font-bold text-lg sm:text-2xl ml-2 sm:ml-10 pl-2 sm:pl-5">
              StockAnalysis.<span className="text-[#615fff]">ai</span>
            </Link>
          </React.Suspense>
        </div>

        <div className="flex items-center justify-end space-x-2 sm:space-x-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (ticker.trim()) {
                setSymbol(ticker);
                setTicker('');
                router.push(`/search/${ticker.toUpperCase()}`);
              }
            }}
            className="relative"
          >
            <div className={cn(
              "flex items-center bg-white dark:bg-zinc-900 border rounded-lg transition-all duration-200",
              isFocused ? "border-[#615fff] shadow-[0_2px_8px_rgba(97,95,255,0.15)]" : "border-zinc-200 dark:border-zinc-800"
            )}>
              <div className="flex items-center pl-2 sm:pl-3 pr-1 sm:pr-2">
                <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-400" />
              </div>
              <input
                type="text"
                placeholder="Stock ticker..."
                value={ticker}
                onChange={(e) => setTicker(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                className="w-28 sm:w-40 md:w-64 px-1 sm:px-2 py-1.5 sm:py-2 bg-transparent border-0 focus:outline-none text-xs sm:text-sm placeholder:text-zinc-400"
              />
              {showSuggestions && suggestions.length>0 &&
                <ul className='absolute top-full left-0 w-full bg-white dark:bg-zinc-900 border rounded-lg shadow-md overflow-y-auto max-h-[300px] '>
                  {suggestions.map((suggestion) => (
                    <li key={suggestion.symbol} className='px-2 py-1.5 sm:py-2 text-sm cursor-pointer hover:bg-[#615fff]/5 dark:hover:bg-[#615fff]/10'
                      onClick={()=>{
                        setTicker('');
                        setSymbol(suggestion.symbol);
                        setShowSuggestions(false);
                        router.push(`/search/${suggestion.symbol.toUpperCase()}`);
                      }}
                    >
                      <div className='flex justify-between'>
                        <div className="flex flex-col">
                          <strong className='text-[#615fff]'>{suggestion.symbol}</strong>
                          <p>{suggestion.name}</p>
                        </div>
                        <div className="flex flex-col items-end">
                          <p className='text-muted-foreground'>{suggestion.exchange}</p>
                          <p className='text-muted-foreground'>{suggestion.currency}</p>
                        </div>
                      </div>
                      <hr />
                    </li>
                  ))}
                </ul>
              }
            </div>
          </form>

          <div className="flex items-center">
            <Button
              variant="outline"
              size="icon"
              className={cn(
                "h-8 w-8 sm:h-9 sm:w-9 rounded-lg border-2 transition-all duration-200",
                "border-zinc-200 hover:border-[#615fff] dark:border-zinc-800 dark:hover:border-[#615fff]",
                "bg-white hover:bg-[#615fff]/5 dark:bg-zinc-900"
              )}
            >
              <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#615fff]" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
