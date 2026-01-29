'use client'

import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import Overview from '@/components/new-components/overview'
import ProsAndCons from '@/components/new-components/pros-and-cons'
import PeerComparison from '@/components/new-components/peer-comparison'
import QuarterlyResults from '@/components/new-components/quarterly-results'
import Chart from '@/components/new-components/Chart'
import { useStock } from '@/contexts/StockContext'
import ProfitLoss from '@/components/new-components/profit-loss'
import BalanceSheet from '@/components/new-components/balance-sheet'
import Ratios from '@/components/new-components/ratios'
import ShareholdingPattern from '@/components/new-components/shareholding-pattern'
import Documents from '@/components/new-components/documents'
import Card, { ErrorCard } from '@/components/new-components/Card'
import FullScreenSpinner from '@/components/new-components/FullPageSpinner'
import { motion } from 'framer-motion'
import { AlertCircle, Search, RefreshCw, Home } from 'lucide-react'
import SalesChart from '@/components/new-components/SalesChart'
import StockPriceVolumeChart from '@/components/new-components/StockPriceVolumeChart'

export default function StockPage() {
  const params = useParams()
  const router = useRouter()
  const tickerName = params.tickername as string
  const { isLoading, stockData, isIndian } = useStock()

  // Sample data for SalesChart
  const sampleSalesData = [
    { date: "2023-01-01", sales: 1200, trend: 4.5 },
    { date: "2023-02-01", sales: 1500, trend: 5.2 },
    { date: "2023-03-01", sales: 1800, trend: 6.1 },
    { date: "2023-04-01", sales: 1600, trend: 5.8 },
    { date: "2023-05-01", sales: 2000, trend: 7.2 },
    { date: "2023-06-01", sales: 2200, trend: 7.8 },
    { date: "2023-07-01", sales: 2400, trend: 8.1 },
    { date: "2023-08-01", sales: 2100, trend: 7.5 },
    { date: "2023-09-01", sales: 2300, trend: 7.9 },
    { date: "2023-10-01", sales: 2500, trend: 8.3 },
    { date: "2023-11-01", sales: 2700, trend: 8.8 },
    { date: "2023-12-01", sales: 3000, trend: 9.2 }
  ]

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] bg-gradient-to-b from-gray-50 to-white dark:from-zinc-900 dark:to-zinc-950">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-[#615fff]/10 blur-xl rounded-full"></div>
            <RefreshCw className="w-12 h-12 text-[#615fff] animate-spin relative z-10" />
          </div>
          <p className="text-muted-foreground">Loading stock data...</p>
        </motion.div>
      </div>
    )
  }

  if(stockData?.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] bg-gradient-to-b from-gray-50 to-white dark:from-zinc-900 dark:to-zinc-950 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-md w-full"
        >
          <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-full">
                <AlertCircle className="w-12 h-12 text-red-500" />
              </div>
            </div>
            <h2 className="text-2xl font-semibold mb-2">No Data Found</h2>
            <p className="text-muted-foreground mb-6">
              We couldn't find any data for {tickerName.toUpperCase()}. Please check the ticker symbol and try again.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => router.push('/')}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-[#615fff] text-white rounded-lg hover:bg-[#4f4cff] transition-colors"
              >
                <Home className="w-4 h-4" />
                Return Home
              </button>
              <button
                onClick={() => router.refresh()}
                className="flex items-center justify-center gap-2 px-4 py-2 border border-[#615fff] text-[#615fff] rounded-lg hover:bg-[#f0f0ff] transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Try Again
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    )
  }

  if(isLoading === false && !stockData) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] bg-gradient-to-b from-gray-50 to-white dark:from-zinc-900 dark:to-zinc-950 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-md w-full"
        >
          <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-full">
                <Search className="w-12 h-12 text-yellow-500" />
              </div>
            </div>
            <h2 className="text-2xl font-semibold mb-2">Invalid Ticker</h2>
            <p className="text-muted-foreground mb-6">
              Please search for a valid ticker symbol. The ticker you entered might be incorrect or not available in our database.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => router.push('/')}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-[#615fff] text-white rounded-lg hover:bg-[#4f4cff] transition-colors"
              >
                <Home className="w-4 h-4" />
                Return Home
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-zinc-900 dark:to-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Overview />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.09 }}
        >
          <StockPriceVolumeChart />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <ProsAndCons />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <PeerComparison />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <QuarterlyResults />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <ProfitLoss/>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <BalanceSheet/>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <Ratios/>
        </motion.div>
        
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <ShareholdingPattern/>
        </motion.div> */}
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
        >
          <Documents/>
        </motion.div>
      </div>
    </div>
  )
}