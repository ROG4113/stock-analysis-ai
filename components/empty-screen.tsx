import { UseChatHelpers } from 'ai/react'
import { Button } from '@/components/ui/button'
import { ExternalLink } from '@/components/external-link'
import { IconArrowRight } from '@/components/ui/icons'
import { 
  BarChart3, 
  LineChart, 
  Search, 
  Globe,
  TrendingUp,
  Newspaper,
  ChevronRight
} from 'lucide-react'
import { motion } from 'framer-motion'

const examples = [
  {
    heading: 'Real-time Analysis',
    subheading: 'Get instant insights on any stock with AI-powered analysis',
    icon: BarChart3,
    message: 'Analyze the current state of Tesla stock'
  },
  {
    heading: 'Stock Chart',
    subheading: 'Visualize market trends for $GOOGL',
    icon: LineChart,
    message: 'Show me the stock chart for Google'
  },
  {
    heading: 'Stock Screener',
    subheading: 'Find potential investment opportunities',
    icon: Search,
    message: 'Find stocks with high growth potential in tech sector'
  },
  {
    heading: 'Market Overview',
    subheading: 'See sector-wise stock performance',
    icon: Globe,
    message: 'How is the stock market performing today by sector?'
  },
  {
    heading: 'Check Stock Price',
    subheading: 'Get the latest price for Apple Inc.',
    icon: TrendingUp,
    message: 'What is the current stock price of Apple?'
  },
  {
    heading: 'Financial Reports',
    subheading: "Analyze Microsoft's latest performance",
    icon: Newspaper,
    message: "Show me Microsoft's latest quarterly report"
  }
]

export function EmptyScreen() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mx-auto max-w-3xl px-2 sm:px-4 pb-[100px] sm:pb-[140px] md:pb-[160px]"
    >
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-xl border bg-background p-4 sm:p-6 md:p-8 mb-4 sm:mb-8"
      >
        <div className="flex flex-col items-center text-center">
          <motion.h1 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4"
          >
            StockAnalysis<span className="text-[#615fff]">.ai</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-muted-foreground text-sm sm:text-base max-w-2xl mb-4 sm:mb-6 px-2 sm:px-4"
          >
            Your AI-powered companion for intelligent stock market analysis. Get real-time insights, 
            detailed company analysis, and market trends at your fingertips.
          </motion.p>
        </div>
      </motion.div>
    </motion.div>
  )
}