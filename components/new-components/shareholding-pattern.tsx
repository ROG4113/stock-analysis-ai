'use client'

import React from 'react'
import Card from './Card'
import { useStock } from '@/contexts/StockContext'

export default function ShareholdingPattern() {
  const { stockData } = useStock()
  const [view, setView] = React.useState<'quarterly' | 'yearly'>('quarterly')

  return (
    <Card style="!px-0">
        <div className="flex items-start justify-between mb-3 sm:mb-4 px-4 sm:px-6 flex-col sm:flex-row gap-3 sm:gap-0">
          <div className="flex flex-col gap-2 sm:gap-4 w-full sm:w-auto">
            <h2 className="text-xl sm:text-2xl font-medium">Shareholding Pattern</h2>
            <p className="text-xs sm:text-sm text-gray-600">Numbers in percentages</p>
          </div>
          {/* <div className="flex items-center gap-1 sm:gap-2 mt-2 sm:mt-0 w-full sm:w-auto justify-start sm:justify-end">
            <div className="inline-flex rounded-lg border border-gray-200 p-1">
              <button
                onClick={() => setView('quarterly')}
                className={`px-2 sm:px-3 py-1 text-xs rounded-md ${
                  view === 'quarterly'
                    ? 'bg-[#615fff]/10 text-[#615fff]'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Quarterly
              </button>
              <button
                onClick={() => setView('yearly')}
                className={`px-2 sm:px-3 py-1 text-xs rounded-md ${
                  view === 'yearly'
                    ? 'bg-[#615fff]/10 text-[#615fff]'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Yearly
              </button>
            </div>
            <button className="px-2 sm:px-3 py-1 text-xs border border-[#615fff] text-[#615fff] rounded-lg hover:bg-[#615fff]/10">
              TRADES
            </button>
          </div> */}
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-1.5 sm:py-2 px-2 sm:px-4"></th>
                  {['Mar 2022', 'Jun 2022', 'Sep 2022', 'Dec 2022', 'Mar 2023', 'Jun 2023', 'Sep 2023', 'Dec 2023', 'Mar 2024', 'Jun 2024', 'Sep 2024', 'Dec 2024'].map((date) => (
                    <th key={date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4 font-medium text-muted-foreground whitespace-nowrap">{date}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-muted/50 bg-gray-100">
                  <td className="py-1.5 sm:py-2 font-medium px-2 sm:px-4">Promoters</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">75.00%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">75.00%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">75.00%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">75.00%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">75.00%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">75.00%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">75.00%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">75.00%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">51.00%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">51.00%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">51.00%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">51.00%</td>
                </tr>
                <tr className="border-b hover:bg-muted/50">
                  <td className="py-1.5 sm:py-2 font-medium px-2 sm:px-4">FIIs</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">2.84%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">2.76%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">3.04%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">3.11%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">3.20%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">3.31%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">3.49%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">3.64%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">6.47%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">8.93%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">9.48%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">9.70%</td>
                </tr>
                <tr className="border-b hover:bg-muted/50 bg-gray-100">
                  <td className="py-1.5 sm:py-2 font-medium px-2 sm:px-4">DIIs</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">11.91%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">12.54%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">12.50%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">12.44%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">12.35%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">12.47%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">12.93%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">12.63%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">33.68%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">31.30%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">31.49%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">30.81%</td>
                </tr>
                <tr className="border-b hover:bg-muted/50">
                  <td className="py-1.5 sm:py-2 font-medium px-2 sm:px-4">Public</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">10.25%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">9.70%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">9.45%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">9.44%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">9.43%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">9.23%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">8.58%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">8.73%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">8.84%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">8.77%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">8.01%</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">8.48%</td>
                </tr>
                <tr className="border-b hover:bg-muted/50 bg-gray-100">
                  <td className="py-1.5 sm:py-2 font-medium px-2 sm:px-4">No. of Shareholders</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">1,40,140</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">1,39,624</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">1,25,584</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">1,26,219</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">1,26,361</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">1,24,507</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">1,14,284</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">1,18,984</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">1,23,148</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">1,04,436</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">93,110</td>
                  <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4">89,393</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
    </Card>
  )
} 