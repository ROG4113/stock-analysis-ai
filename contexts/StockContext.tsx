'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

interface StockContextType {
  isLoading: boolean
  stockData: any | null
  peerComparision: any | null
  isIndian: boolean
  setStockData: (data: any) => void
  setPeerComparision: (data: any) => void
  setIsLoading: (loading: boolean) => void
  setIsIndian: (isIndian: boolean) => void
  historicalMarketCapitalization: any | null
  setHistoricalMarketCapitalization: (data: any) => void
  incomeStatement: any | null
  setIncomeStatement: (data: any) => void
  balanceSheetStatement: any | null
  setBalanceSheetStatement: (data: any) => void
  ratios: any | null
  setRatios: (data: any) => void
  dividends: any | null
  setDividends: (data: any) => void
  quote: any | null
  setQuote: (data: any) => void
  news: any | null
  setNews: (data: any) => void
  secFilings: any | null
  setSecFilings: (data: any) => void
}

const StockContext = createContext<StockContextType | undefined>(undefined)

export function StockProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(false)
  const [stockData, setStockData] = useState<any | null>(null)
  const [peerComparision, setPeerComparision] = useState<any | null>(null)
  const [historicalMarketCapitalization, setHistoricalMarketCapitalization] = useState<any | null>(null)
  const [isIndian, setIsIndian] = useState(false)
  const [incomeStatement, setIncomeStatement] = useState<any | null>(null)
  const [balanceSheetStatement, setBalanceSheetStatement] = useState<any | null>(null)
  const [ratios, setRatios] = useState<any | null>(null)
  const [dividends, setDividends] = useState<any | null>(null)
  const [quote, setQuote] = useState<any | null>(null)
  const [news, setNews] = useState<any | null>(null)
  const [secFilings, setSecFilings] = useState<any | null>(null)

  // Load initial state from localStorage on mount
  useEffect(() => {
    const savedStockData = localStorage.getItem('stockData')
    const savedPeerComparision = localStorage.getItem('peerComparision')
    const savedHistoricalMarketCapitalization = localStorage.getItem('historicalMarketCapitalization')
    const savedIsIndian = localStorage.getItem('isIndian')
    const savedIncomeStatement = localStorage.getItem('incomeStatement')
    const savedBalanceSheetStatement = localStorage.getItem('balanceSheetStatement')
    const savedRatios = localStorage.getItem('ratios')
    const savedDividends = localStorage.getItem('dividends')
    const savedQuote = localStorage.getItem('quote')
    const savedNews = localStorage.getItem('news')
    const savedSecFilings = localStorage.getItem('secFilings')

    if (savedStockData) setStockData(JSON.parse(savedStockData))
    if (savedPeerComparision) setPeerComparision(JSON.parse(savedPeerComparision))
    if (savedHistoricalMarketCapitalization) setHistoricalMarketCapitalization(JSON.parse(savedHistoricalMarketCapitalization))
    if (savedIsIndian) setIsIndian(JSON.parse(savedIsIndian))
    if (savedIncomeStatement) setIncomeStatement(JSON.parse(savedIncomeStatement))
    if (savedBalanceSheetStatement) setBalanceSheetStatement(JSON.parse(savedBalanceSheetStatement))
    if (savedRatios) setRatios(JSON.parse(savedRatios))
    if (savedDividends) setDividends(JSON.parse(savedDividends))
    if (savedQuote) setQuote(JSON.parse(savedQuote))
    if (savedNews) setNews(JSON.parse(savedNews))
    if (savedSecFilings) setSecFilings(JSON.parse(savedSecFilings))
  }, [])

  // Save state to localStorage whenever any stock data changes
  useEffect(() => {
    if (stockData) localStorage.setItem('stockData', JSON.stringify(stockData))
    if (peerComparision) localStorage.setItem('peerComparision', JSON.stringify(peerComparision))
    if (historicalMarketCapitalization) localStorage.setItem('historicalMarketCapitalization', JSON.stringify(historicalMarketCapitalization))
    localStorage.setItem('isIndian', JSON.stringify(isIndian))
    if (incomeStatement) localStorage.setItem('incomeStatement', JSON.stringify(incomeStatement))
    if (balanceSheetStatement) localStorage.setItem('balanceSheetStatement', JSON.stringify(balanceSheetStatement))
    if (ratios) localStorage.setItem('ratios', JSON.stringify(ratios))
    if (dividends) localStorage.setItem('dividends', JSON.stringify(dividends))
    if (quote) localStorage.setItem('quote', JSON.stringify(quote))
    if (news) localStorage.setItem('news', JSON.stringify(news))
    if (secFilings) localStorage.setItem('secFilings', JSON.stringify(secFilings))
  }, [stockData, peerComparision, historicalMarketCapitalization, isIndian, incomeStatement, balanceSheetStatement, ratios, dividends, quote, news, secFilings])

  return (
    <StockContext.Provider value={{
      isLoading,
      setIsLoading,
      stockData,
      setStockData,
      peerComparision,
      setPeerComparision,
      isIndian,
      setIsIndian,
      historicalMarketCapitalization,
      setHistoricalMarketCapitalization,
      incomeStatement,
      setIncomeStatement,
      balanceSheetStatement,
      setBalanceSheetStatement,
      ratios,
      setRatios,
      dividends,
      setDividends,
      quote,
      setQuote,
      news,
      setNews,
      secFilings,
      setSecFilings
    }}>
      {children}
    </StockContext.Provider>
  )
}

export function useStock() {
  const context = useContext(StockContext)
  if (context === undefined) {
    throw new Error('useStock must be used within a StockProvider')
  }
  return context
} 