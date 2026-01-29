'use client'

import React from 'react'
import Card from './Card'
import { useStock } from '@/contexts/StockContext'

interface Ratio {
    symbol: string;
    date: string;
    fiscalYear: string;
    period: string;
    reportedCurrency: string;
    marketCap: number;
    enterpriseValue: number;
    evToSales: number;
    evToOperatingCashFlow: number;
    evToFreeCashFlow: number;
    evToEBITDA: number;
    netDebtToEBITDA: number;
    currentRatio: number;
    incomeQuality: number;
    grahamNumber: number;
    grahamNetNet: number;
    taxBurden: number;
    interestBurden: number;
    workingCapital: number;
    investedCapital: number;
    returnOnAssets: number;
    operatingReturnOnAssets: number;
    returnOnTangibleAssets: number;
    returnOnEquity: number;
    returnOnInvestedCapital: number;
    returnOnCapitalEmployed: number;
    earningsYield: number;
    freeCashFlowYield: number;
    capexToOperatingCashFlow: number;
    capexToDepreciation: number;
    capexToRevenue: number;
    salesGeneralAndAdministrativeToRevenue: number;
    researchAndDevelopementToRevenue: number;
    stockBasedCompensationToRevenue: number;
    intangiblesToTotalAssets: number;
    averageReceivables: number;
    averagePayables: number;
    averageInventory: number;
    daysOfSalesOutstanding: number;
    daysOfPayablesOutstanding: number;
    daysOfInventoryOutstanding: number;
    operatingCycle: number;
    cashConversionCycle: number;
    freeCashFlowToEquity: number;
    freeCashFlowToFirm: number;
    tangibleAssetValue: number;
    netCurrentAssetValue: number;
}

export default function Ratios() {
  const { stockData, isIndian, ratios, incomeStatement } = useStock()
  const currencySymbol = isIndian ? '₹' : '$'

  function formatPercentage(num: number | null) {
    if (num === null) return '-';
    return (num * 100).toFixed(2) + '%';
  }

  function formatNumber(num: number | null) {
    if (num === null) return '-';
    return num.toFixed(2);
  }

  function getRevenueForDate(date: string) {
    const statement = incomeStatement?.find((s: { date: string; revenue: number }) => s.date === date);
    return statement?.revenue || 1;
  }

  return (
    <Card style="!px-0">
      <div className="flex justify-between mb-3 sm:mb-4 px-4 sm:px-6 flex-col gap-2 sm:gap-4">
        <h2 className="text-xl sm:text-2xl font-medium">Ratios</h2>
        <div className="flex items-center gap-1 sm:gap-2 text-xs text-gray-500">
          <span className='text-xs sm:text-sm text-muted-foreground'>Consolidated Figures in {currencySymbol} {isIndian ? 'Crores' : 'Millions'}</span>
          <button className="text-[#615fff] hover:underline text-xs sm:text-sm">View Standalone</button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[800px]">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b">
                <th className="text-left py-1.5 sm:py-2 px-2 sm:px-4 font-medium text-muted-foreground whitespace-nowrap">Particulars</th>
                {ratios?.slice().reverse().map((ratio: Ratio) => (
                  <th key={ratio.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4 font-medium text-muted-foreground whitespace-nowrap">
                    {new Date(ratio.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="py-1.5 sm:py-2 font-medium px-2 sm:px-4">Debtor Days</td>
                {ratios?.slice().reverse().map((ratio: Ratio) => (
                  <td key={ratio.date} className="text-right px-2 sm:px-4">
                    {formatNumber(ratio.daysOfSalesOutstanding)}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="py-1.5 sm:py-2 font-medium px-2 sm:px-4">Inventory Days</td>
                {ratios?.slice().reverse().map((ratio: Ratio) => (
                  <td key={ratio.date} className="text-right px-2 sm:px-4">
                    {formatNumber(ratio.daysOfInventoryOutstanding)}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="py-1.5 sm:py-2 font-medium px-2 sm:px-4">Days Payable</td>
                {ratios?.slice().reverse().map((ratio: Ratio) => (
                  <td key={ratio.date} className="text-right px-2 sm:px-4">
                    {formatNumber(ratio.daysOfPayablesOutstanding)}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="py-1.5 sm:py-2 font-medium px-2 sm:px-4">Cash Conversion Cycle</td>
                {ratios?.slice().reverse().map((ratio: Ratio) => (
                  <td key={ratio.date} className={`text-right px-2 sm:px-4 ${ratio.cashConversionCycle < 0 ? 'text-red-600' : ''}`}>
                    {formatNumber(ratio.cashConversionCycle)}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="py-1.5 sm:py-2 font-medium px-2 sm:px-4">Working Capital Days</td>
                {ratios?.slice().reverse().map((ratio: Ratio) => (
                  <td key={ratio.date} className={`text-right px-2 sm:px-4 ${ratio.workingCapital < 0 ? 'text-red-600' : ''}`}>
                    {formatNumber((ratio.workingCapital / getRevenueForDate(ratio.date)) * 365)}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="py-1.5 sm:py-2 font-medium px-2 sm:px-4">ROCE %</td>
                {ratios?.slice().reverse().map((ratio: Ratio) => (
                  <td key={ratio.date} className="text-right px-2 sm:px-4">
                    {formatPercentage(ratio.returnOnCapitalEmployed)}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </Card>
  )
} 