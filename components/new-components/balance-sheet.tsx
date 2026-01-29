'use client'

import React from 'react'
import Card from './Card'
import { useStock } from '@/contexts/StockContext'

interface BalanceSheet {
    date: string;
    symbol: string;
    reportedCurrency: string;
    cik: string;
    filingDate: string;
    acceptedDate: string;
    fiscalYear: string;
    period: string;
    cashAndCashEquivalents: number;
    shortTermInvestments: number;
    cashAndShortTermInvestments: number;
    netReceivables: number;
    accountsReceivables: number;
    otherReceivables: number;
    inventory: number;
    prepaids: number;
    otherCurrentAssets: number;
    totalCurrentAssets: number;
    propertyPlantEquipmentNet: number;
    goodwill: number;
    intangibleAssets: number;
    goodwillAndIntangibleAssets: number;
    longTermInvestments: number;
    taxAssets: number;
    otherNonCurrentAssets: number;
    totalNonCurrentAssets: number;
    otherAssets: number;
    totalAssets: number;
    totalPayables: number;
    accountPayables: number;
    otherPayables: number;
    accruedExpenses: number;
    shortTermDebt: number;
    capitalLeaseObligationsCurrent: number;
    taxPayables: number;
    deferredRevenue: number;
    otherCurrentLiabilities: number;
    totalCurrentLiabilities: number;
    longTermDebt: number;
    capitalLeaseObligationsNonCurrent: number;
    deferredRevenueNonCurrent: number;
    deferredTaxLiabilitiesNonCurrent: number;
    otherNonCurrentLiabilities: number;
    totalNonCurrentLiabilities: number;
    otherLiabilities: number;
    capitalLeaseObligations: number;
    totalLiabilities: number;
    treasuryStock: number;
    preferredStock: number;
    commonStock: number;
    retainedEarnings: number;
    additionalPaidInCapital: number;
    accumulatedOtherComprehensiveIncomeLoss: number;
    otherTotalStockholdersEquity: number;
    totalStockholdersEquity: number;
    totalEquity: number;
    minorityInterest: number;
    totalLiabilitiesAndTotalEquity: number;
    totalInvestments: number;
    totalDebt: number;
    netDebt: number;
}

export default function BalanceSheet() {
  const { stockData, isIndian, balanceSheetStatement } = useStock()
  const currencySymbol = isIndian ? '₹' : '$'

  function formatCurrencyShort(amount: number, currencySymbol: string) {
    const absAmount = Math.abs(amount);
    let formatted;

    if (absAmount >= 1.0e12) {
        formatted = (amount / 1.0e12).toFixed(1) + 'T';
    } else if (absAmount >= 1.0e9) {
        formatted = (amount / 1.0e9).toFixed(1) + 'B';
    } else if (absAmount >= 1.0e6) {
        formatted = (amount / 1.0e6).toFixed(1) + 'M';
    } else if (absAmount >= 1.0e3) {
        formatted = (amount / 1.0e3).toFixed(1) + 'K';
    } else {
        formatted = amount.toFixed(2);
    }

    return `${formatted}`;
  }

  return (
    <Card style="!px-0">
      <div className="flex justify-between px-4 sm:px-6 mb-3 sm:mb-4 flex-col sm:flex-row gap-3 sm:gap-0">
        <div className="flex flex-col gap-2 sm:gap-4">
          <h2 className="text-xl sm:text-2xl font-medium">Balance Sheet</h2>
          <div className="flex gap-1">
            <span className="text-xs sm:text-sm text-muted-foreground">Consolidated Figures in {currencySymbol} / </span>
            <button className="text-xs sm:text-sm text-[#615fff] hover:underline">View Standalone</button>
          </div>
        </div>
        <div>
          <button className="text-xs sm:text-sm text-[#615fff] hover:underline mt-2 sm:mt-0 border border-[#615fff] px-2 sm:px-3 py-1 rounded-lg flex items-center gap-2">CORPORATE ACTIONS</button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[800px]">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b">
                <th className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium"></th>
                {balanceSheetStatement?.slice().reverse().map((statement: BalanceSheet) => (
                  <th key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4 font-medium text-muted-foreground whitespace-nowrap">
                    {new Date(statement.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-muted/50 bg-gray-100">
              <td className="py-1.5 sm:py-2 font-medium px-2 sm:px-4">Equity Capital</td>
                {balanceSheetStatement?.slice().reverse().map((statement: BalanceSheet) => (
                  <td key={statement.date} className="text-right px-2 sm:px-4">
                    {formatCurrencyShort(statement.commonStock, currencySymbol)}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-muted/50">
              <td className="py-1.5 sm:py-2 font-medium px-2 sm:px-4">Reserves</td>
                {balanceSheetStatement?.slice().reverse().map((statement: BalanceSheet) => (
                  <td key={statement.date} className="text-right px-2 sm:px-4">
                    {formatCurrencyShort(statement.retainedEarnings, currencySymbol)}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-muted/50 bg-gray-100">
                <td className="py-1.5 sm:py-2 font-medium px-2 sm:px-4">Borrowings</td>
                {balanceSheetStatement?.slice().reverse().map((statement: BalanceSheet) => (
                  <td key={statement.date} className="text-right px-2 sm:px-4">
                    {formatCurrencyShort(statement.totalDebt, currencySymbol)}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-muted/50">
                <td className="py-1.5 sm:py-2 font-medium px-2 sm:px-4">Other Liabilities</td>
                {balanceSheetStatement?.slice().reverse().map((statement: BalanceSheet) => (
                  <td key={statement.date} className="text-right px-2 sm:px-4">
                    {formatCurrencyShort((statement.otherCurrentLiabilities + statement.totalCurrentLiabilities), currencySymbol)}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-muted/50 bg-gray-100">
                <td className="py-1.5 sm:py-2 font-medium px-2 sm:px-4">Total Liabilities</td>
                {balanceSheetStatement?.slice().reverse().map((statement: BalanceSheet) => (
                  <td key={statement.date} className="text-right px-2 sm:px-4">
                    {formatCurrencyShort(statement.totalLiabilities, currencySymbol)}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-muted/50">
                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium">Fixed Assets</td>
                {balanceSheetStatement?.slice().reverse().map((statement: BalanceSheet) => (
                  <td key={statement.date} className="text-right px-2 sm:px-4">
                    {formatCurrencyShort(statement.propertyPlantEquipmentNet, currencySymbol)}
                  </td>
                ))}
              </tr>
              {/* Missing: CWIP data is not available in the API */}
              {/* <tr className="border-b hover:bg-muted/50 bg-gray-100">
                <td className="py-1.5 sm:py-2 font-medium px-2 sm:px-4">CWIP</td>
                {balanceSheetStatement?.map((statement: BalanceSheet) => (
                  <td key={statement.date} className="text-right px-2 sm:px-4">
                    {formatCurrencyShort(statement.propertyPlantEquipmentNet, currencySymbol)}
                  </td>
                ))}
              </tr> */}
              <tr className="border-b hover:bg-muted/50 bg-gray-100">
                <td className="py-1.5 sm:py-2 font-medium px-2 sm:px-4">D/E Ratio</td>
                {balanceSheetStatement?.slice().reverse().map((statement: BalanceSheet) => (
                  <td key={statement.date} className="text-right px-2 sm:px-4">
                    {formatCurrencyShort((statement.totalDebt/statement.totalEquity), currencySymbol)}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-muted/50">
                <td className="py-1.5 sm:py-2 font-medium px-2 sm:px-4">Investments</td>
                {balanceSheetStatement?.slice().reverse().map((statement: BalanceSheet) => (
                  <td key={statement.date} className="text-right px-2 sm:px-4">
                    {formatCurrencyShort(statement.totalInvestments, currencySymbol)}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-muted/50 bg-gray-100">
                <td className="py-1.5 sm:py-2 font-medium px-2 sm:px-4">Other Assets</td>
                {balanceSheetStatement?.slice().reverse().map((statement: BalanceSheet) => (
                  <td key={statement.date} className="text-right px-2 sm:px-4">
                    {formatCurrencyShort((statement.otherCurrentAssets + statement.otherNonCurrentAssets), currencySymbol)}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-muted/50">
                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium">Total Assets</td>
                {balanceSheetStatement?.slice().reverse().map((statement: BalanceSheet) => (
                  <td key={statement.date} className="text-right px-2 sm:px-4">
                    {formatCurrencyShort(statement.totalAssets, currencySymbol)}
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