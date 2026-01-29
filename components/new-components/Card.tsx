'use client'

import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'

interface CardProps {
  children: React.ReactNode
  style?: string
}

export default function Card({ children, style }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "relative overflow-hidden",
        "bg-white dark:bg-zinc-900 rounded-xl",
        "border border-[#615fff]/10",
        "shadow-[0_4px_20px_rgba(97,95,255,0.05)]",
        "p-6 sm:p-8",
        style
      )}
    >
      {children}
    </motion.div>
  )
}

export function ErrorCard({ message, onReturnHome }: { message: string, onReturnHome?: () => void }) {
  return (
    <Card style="flex flex-col items-center justify-center gap-6 min-h-[300px] text-center p-8">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-16 h-16 rounded-full bg-[#615fff]/10 flex items-center justify-center"
      >
        <ArrowLeft className="w-8 h-8 text-[#615fff]" />
      </motion.div>
      
      <div className="space-y-2">
        <h3 className="text-xl sm:text-2xl font-semibold text-zinc-800 dark:text-zinc-200">
          {message}
        </h3>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
          Please try searching for a different ticker symbol
        </p>
      </div>

      {onReturnHome && (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onReturnHome}
          className="mt-4 bg-[#615fff] text-white px-6 py-2.5 rounded-lg font-medium 
            hover:bg-[#615fff]/90 transition-colors duration-200
            focus:outline-none focus:ring-2 focus:ring-[#615fff]/20"
        >
          Return to Home
        </motion.button>
      )}
    </Card>
  )
}