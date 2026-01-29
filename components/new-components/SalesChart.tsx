'use client'

import React, { useState } from 'react'
import { Bar, ComposedChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import Card from './Card'
import { motion } from 'framer-motion'

interface SalesDataPoint {
  date: string
  sales: number
  trend: number
}

interface SalesChartProps {
  data: SalesDataPoint[]
  isIndian?: boolean
}

const CustomTooltip = ({ active, payload, label, currencySymbol, isIndian }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-zinc-800 p-4 rounded-lg shadow-lg border border-gray-100 dark:border-zinc-700">
        <p className="text-sm font-medium mb-2">
          {new Date(label).toLocaleDateString('en-US', {
            month: 'long',
            year: 'numeric'
          })}
        </p>
        <div className="space-y-1">
          <p className="text-sm text-gray-600 dark:text-gray-300 flex items-center">
            <span className="w-2 h-2 bg-[#93c5fd] rounded-full mr-2"></span>
            Sales: {currencySymbol}{payload[0].value.toLocaleString()}{isIndian ? 'Cr' : 'M'}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-300 flex items-center">
            <span className="w-2 h-2 bg-[#4f46e5] rounded-full mr-2"></span>
            Growth: {payload[1].value.toFixed(1)}%
          </p>
        </div>
      </div>
    )
  }
  return null
}

export default function SalesChart({ data, isIndian = false }: SalesChartProps) {
  const currencySymbol = isIndian ? '₹' : '$'
  const [hoveredBar, setHoveredBar] = useState<number | null>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  // Calculate min and max values for better axis scaling
  const minSales = Math.min(...data.map(d => d.sales))
  const maxSales = Math.max(...data.map(d => d.sales))
  const salesDomain = [minSales * 0.8, maxSales * 1.2]

  const minTrend = Math.min(...data.map(d => d.trend))
  const maxTrend = Math.max(...data.map(d => d.trend))
  const trendDomain = [minTrend * 0.8, maxTrend * 1.2]

  return (
    <Card style="!px-0">
      <div className="flex justify-between px-4 sm:px-6 flex-col gap-2 sm:gap-4">
        <div className="flex flex-col gap-2 sm:gap-4">
          <h2 className="text-xl sm:text-2xl font-medium">Sales Performance</h2>
          <p className="text-xs sm:text-sm text-muted-foreground">Monthly sales and growth trends in {isIndian ? 'Crores' : 'Millions'}</p>
        </div>
      </div>

      <div className="h-[400px] w-full px-4">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 20,
            }}
            onMouseMove={(state) => {
              if (state?.activeTooltipIndex !== undefined) {
                setHoveredIndex(state.activeTooltipIndex)
                setHoveredBar(state.activeTooltipIndex)
              }
            }}
            onMouseLeave={() => {
              setHoveredIndex(null)
              setHoveredBar(null)
            }}
          >
            <defs>
              <linearGradient id="marketCapGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#615fff" stopOpacity={0.8}/>
                <stop offset="100%" stopColor="#615fff" stopOpacity={0.2}/>
              </linearGradient>
              <linearGradient id="trendGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#615fff" stopOpacity={1}/>
                <stop offset="100%" stopColor="#615fff" stopOpacity={0.8}/>
              </linearGradient>
            </defs>
            
            <CartesianGrid 
              strokeDasharray="3 3" 
              vertical={false} 
              stroke="#e5e7eb" 
              className="dark:opacity-20"
            />
            
            <XAxis
              dataKey="date"
              tickFormatter={(value) => {
                const date = new Date(value)
                return date.toLocaleDateString('en-US', {
                  month: 'short',
                  year: '2-digit'
                })
              }}
              tick={{ fontSize: 12 }}
              tickLine={false}
              axisLine={{ stroke: '#e5e7eb' }}
              className="dark:opacity-50"
            />
            
            <YAxis
              yAxisId="left"
              orientation="left"
              tickFormatter={(value) => `${currencySymbol}${value.toLocaleString()}`}
              tick={{ fontSize: 12 }}
              tickLine={false}
              axisLine={false}
              domain={salesDomain}
              className="dark:opacity-50"
              label={{ 
                value: 'Sales', 
                angle: -90, 
                position: 'insideLeft',
                offset: 0,
                style: { fill: 'rgb(113, 113, 122)' }
              }}
            />
            
            <YAxis
              yAxisId="right"
              orientation="right"
              tickFormatter={(value) => `${value.toFixed(1)}%`}
              tick={{ fontSize: 12 }}
              tickLine={false}
              axisLine={false}
              domain={trendDomain}
              className="dark:opacity-50"
              label={{ 
                value: 'Growth (%)', 
                angle: 90, 
                position: 'insideRight',
                offset: 0,
                style: { fill: 'rgb(113, 113, 122)' }
              }}
            />
            
            <Tooltip 
              content={<CustomTooltip currencySymbol={currencySymbol} isIndian={isIndian} />}
              cursor={{ fill: 'transparent' }}
            />
            
            <Bar
              dataKey="sales"
              yAxisId="left"
              fill="url(#marketCapGradient)"
              radius={[4, 4, 0, 0]}
              barSize={40}
              className="transition-opacity duration-200"
              style={{
                opacity: (hoveredBar === null || hoveredBar === hoveredIndex) ? 1 : 0.5
              }}
            />
            
            <Line
              type="monotone"
              dataKey="trend"
              yAxisId="right"
              stroke="url(#trendGradient)"
              strokeWidth={3}
              dot={false}
              activeDot={{
                r: 6,
                fill: '#615fff',
                strokeWidth: 2,
                stroke: '#fff'
              }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
} 