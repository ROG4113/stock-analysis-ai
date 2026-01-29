import * as React from 'react'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { PromptForm } from '@/components/prompt-form'
import { ButtonScrollToBottom } from '@/components/button-scroll-to-bottom'
// import { IconShare } from '@/components/ui/icons'
import { FooterText } from '@/components/footer'
import { useAIState, useActions, useUIState } from 'ai/rsc'
import type { AI } from '@/lib/chat/actions'
import { nanoid } from 'nanoid'
import { UserMessage } from './stocks/message'
import { motion } from 'framer-motion'
import { Sparkles, TrendingUp, LineChart, Newspaper, BarChart3, Search } from 'lucide-react'

export interface ChatPanelProps {
  id?: string
  title?: string
  input: string
  setInput: (value: string) => void
  isAtBottom: boolean
  scrollToBottom: () => void
}

export function ChatPanel({
  id,
  title,
  input,
  setInput,
  isAtBottom,
  scrollToBottom
}: ChatPanelProps) {
  const [aiState] = useAIState()
  const [messages, setMessages] = useUIState<typeof AI>()
  const { submitUserMessage } = useActions()

  const exampleMessages = [
    {
      heading: 'Check Stock Price',
      subheading: 'Get the latest price for Apple Inc.',
      message: 'What is the current stock price of Apple?'
    },
    {
      heading: 'Stock Chart',
      subheading: 'Visualize market trends for Apple',
      message: 'Show me the stock chart for apple'
    },
    {
      heading: 'Recent Market News',
      subheading: 'Get insights on Amazon stock events',
      message: 'What are the latest news updates about Amazon?'
    },
    {
      heading: 'Financial Reports',
      subheading: `Analyze Microsoft's latest performance`,
      message: `Show me Microsoft's latest financial reports.`
    },
    {
      heading: 'Market Overview',
      subheading: 'See sector-wise stock performance',
      message: `How is the stock market performing today by sector?`
    },
    {
      heading: 'Stock Screener',
      subheading: 'Find potential investment opportunities',
      message: 'Show me a stock screener for new investment opportunities'
    }
  ]

  interface ExampleMessage {
    heading: string
    subheading: string
    message: string
  }

  const [randExamples, setRandExamples] = useState<ExampleMessage[]>([])

  useEffect(() => {
    const shuffledExamples = [...exampleMessages].sort(
      () => 0.5 - Math.random()
    )
    setRandExamples(shuffledExamples)
  }, [])

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed inset-x-0 bottom-0 w-full bg-gradient-to-b from-transparent via-white/80 to-white dark:via-zinc-900/80 dark:to-zinc-900 backdrop-blur-lg duration-300 ease-in-out peer-[[data-state=open]]:group-[]:lg:pl-[250px] peer-[[data-state=open]]:group-[]:xl:pl-[300px] border-t border-[#615fff]/10 shadow-[0_-4px_10px_rgba(97,95,255,0.05)]"
    >
      <ButtonScrollToBottom
        isAtBottom={isAtBottom}
        scrollToBottom={scrollToBottom}
      />

      <div className="mx-auto max-w-3xl px-2 sm:px-4">
        <div className="space-y-3 sm:space-y-4 px-2 sm:px-4 py-2 sm:py-4">
          {messages.length === 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 pb-2 sm:pb-4">
              {randExamples.map((example, index) => (
                <motion.div
                  key={example.heading}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`
                    group relative cursor-pointer rounded-lg sm:rounded-xl border border-[#615fff]/10 
                    bg-white/50 dark:bg-zinc-900/50 p-3 sm:p-4 
                    hover:bg-[#615fff]/5 hover:shadow-[0_8px_16px_rgba(97,95,255,0.1)] 
                    hover:scale-[1.02] hover:border-[#615fff]/20
                    transition-all duration-200 ease-in-out
                    ${index >= 6 ? 'hidden lg:block' : ''}
                    ${index >= 4 ? 'hidden md:block' : ''}
                  `}
                  onClick={async () => {
                    setMessages(currentMessages => [
                      ...currentMessages,
                      {
                        id: nanoid(),
                        display: <UserMessage>{example.message}</UserMessage>
                      }
                    ])

                    const responseMessage = await submitUserMessage(example.message)
                    setMessages(currentMessages => [...currentMessages, responseMessage])
                  }}
                >
                  <div className="flex items-start gap-2 sm:gap-3">
                    <div className="rounded-lg bg-[#615fff]/10 p-2 sm:p-2.5 group-hover:bg-[#615fff]/20 transition-colors">
                      {index === 0 && <TrendingUp className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#615fff]" />}
                      {index === 1 && <LineChart className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#615fff]" />}
                      {index === 2 && <Newspaper className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#615fff]" />}
                      {index === 3 && <BarChart3 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#615fff]" />}
                      {index === 4 && <Search className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#615fff]" />}
                      {index === 5 && <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#615fff]" />}
                    </div>
                    <div className="flex-1 min-w-0 space-y-0.5 sm:space-y-1">
                      <h3 className="font-semibold text-sm sm:text-base text-[#615fff] group-hover:text-[#615fff]/90 truncate">
                        {example.heading}
                      </h3>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2">
                        {example.subheading}
                      </p>
                    </div>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#615fff]/0 via-[#615fff]/20 to-[#615fff]/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              ))}
            </div>
          )}
        </div>

        <div className="relative space-y-2 sm:space-y-4 border-t border-[#615fff]/10 bg-white/95 dark:bg-zinc-900/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-zinc-900/60 px-2 sm:px-4 py-2 shadow-lg sm:rounded-t-xl sm:border sm:border-[#615fff]/10 sm:px-6">
          <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-[#615fff]/0 via-[#615fff]/20 to-[#615fff]/0" />
          <PromptForm input={input} setInput={setInput} />
          <FooterText className="hidden sm:block text-center text-xs text-[#615fff]/70" />
        </div>
      </div>
    </motion.div>
  )
}
