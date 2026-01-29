'use client'

import React from 'react'
import Card from './Card'
import { useStock } from '@/contexts/StockContext'

interface IncomeStatement {
  date: string;
  symbol: string;
  reportedCurrency: string;
  cik: string;
  filingDate: string;
  acceptedDate: string;
  fiscalYear: string;
  period: string;
  revenue: number;
  costOfRevenue: number;
  grossProfit: number;
  researchAndDevelopmentExpenses: number;
  generalAndAdministrativeExpenses: number;
  sellingAndMarketingExpenses: number;
  sellingGeneralAndAdministrativeExpenses: number;
  otherExpenses: number;
  operatingExpenses: number;
  costAndExpenses: number;
  netInterestIncome: number;
  interestIncome: number;
  interestExpense: number;
  depreciationAndAmortization: number;
  ebitda: number;
  ebit: number;
  nonOperatingIncomeExcludingInterest: number;
  operatingIncome: number;
  totalOtherIncomeExpensesNet: number;
  incomeBeforeTax: number;
  incomeTaxExpense: number;
  netIncomeFromContinuingOperations: number;
  netIncomeFromDiscontinuedOperations: number;
  otherAdjustmentsToNetIncome: number;
  netIncome: number;
  netIncomeDeductions: number;
  bottomLineNetIncome: number;
  eps: number;
  epsDiluted: number;
  weightedAverageShsOut: number;
  weightedAverageShsOutDil: number;
  dividendsPerShare: number;
}

export default function ProfitLoss() {
  const { stockData, isIndian, incomeStatement } = useStock()
  const currencySymbol = isIndian ? '₹' : '$'

  // Format percentage with 2 decimal places
  const formatPercentage = (num: number) => {
    return num.toFixed(2);
  };

  function formatCurrencyShort(amount: number | null = 0, currencySymbol: string) {
    if (amount === null) return '-';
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

  // Calculate compounded growth rate
  const calculateCAGR = (startValue: number, endValue: number, years: number) => {
    if (startValue <= 0) return '-';
    const cagr = (Math.pow(endValue / startValue, 1 / years) - 1) * 100;
    return cagr.toFixed(1) + '%';
  };

  // Get growth metrics
  const getGrowthMetrics = () => {
    if (!incomeStatement || incomeStatement.length < 2) return null;

    const latest = incomeStatement[0];
    const oldest = incomeStatement[incomeStatement.length - 1];
    const threeYearsAgo = incomeStatement[Math.min(2, incomeStatement.length - 1)];
    const fiveYearsAgo = incomeStatement[Math.min(4, incomeStatement.length - 1)];
    const tenYearsAgo = incomeStatement[Math.min(9, incomeStatement.length - 1)];

    return {
      sales: {
        tenYears: calculateCAGR(tenYearsAgo.revenue, latest.revenue, 10),
        fiveYears: calculateCAGR(fiveYearsAgo.revenue, latest.revenue, 5),
        threeYears: calculateCAGR(threeYearsAgo.revenue, latest.revenue, 3),
        ttm: calculateCAGR(incomeStatement[1].revenue, latest.revenue, 1)
      },
      profit: {
        tenYears: calculateCAGR(tenYearsAgo.netIncome, latest.netIncome, 10),
        fiveYears: calculateCAGR(fiveYearsAgo.netIncome, latest.netIncome, 5),
        threeYears: calculateCAGR(threeYearsAgo.netIncome, latest.netIncome, 3),
        ttm: calculateCAGR(incomeStatement[1].netIncome, latest.netIncome, 1)
      }
    };
  };

  const growthMetrics = getGrowthMetrics();

  return (
    <Card style="!px-0">
      <div className="flex justify-between mb-3 sm:mb-4 px-4 sm:px-6 flex-col gap-2 sm:gap-4">
        <h2 className="text-xl sm:text-2xl font-medium">Profit & Loss</h2>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span className='text-xs sm:text-sm text-muted-foreground'>Consolidated Figures in {currencySymbol}</span>
          <button className="text-[#615fff] hover:underline text-xs sm:text-sm">View Standalone</button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[800px]">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b">
                <th className="text-left py-1.5 sm:py-2 px-2 sm:px-4 font-medium text-muted-foreground whitespace-nowrap">Particulars</th>
                {incomeStatement?.slice().reverse().map((statement: IncomeStatement) => (
                  <th key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4 font-medium text-muted-foreground whitespace-nowrap">
                    {new Date(statement.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-muted/50 bg-gray-100">
                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium">Sales</td>
                {incomeStatement?.slice().reverse().map((statement: IncomeStatement) => (
                  <td key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4">
                    {formatCurrencyShort(statement.revenue, currencySymbol)}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-muted/50">
                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium">Expenses</td>
                {incomeStatement?.slice().reverse().map((statement: IncomeStatement) => (
                  <td key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4">
                    {formatCurrencyShort(statement.costAndExpenses, currencySymbol)}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-muted/50 bg-gray-100">
                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium">Operating Profit</td>
                {incomeStatement?.slice().reverse().map((statement: IncomeStatement) => (
                  <td key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4">
                    {formatCurrencyShort(statement.operatingIncome, currencySymbol)}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-muted/50">
                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium">OPM %</td>
                {incomeStatement?.slice().reverse().map((statement: IncomeStatement) => (
                  <td key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4">
                    {formatPercentage((statement.operatingIncome / statement.revenue) * 100)}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-muted/50 bg-gray-100">
                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium">Other Income</td>
                {incomeStatement?.slice().reverse().map((statement: IncomeStatement) => (
                  <td key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4">
                    {formatCurrencyShort(statement.totalOtherIncomeExpensesNet, currencySymbol)}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-muted/50">
                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium">Interest</td>
                {incomeStatement?.slice().reverse().map((statement: IncomeStatement) => (
                  <td key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4">
                    {formatCurrencyShort(statement.interestExpense, currencySymbol)}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-muted/50 bg-gray-100">
                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium">Depreciation</td>
                {incomeStatement?.slice().reverse().map((statement: IncomeStatement) => (
                  <td key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4">
                    {formatCurrencyShort(statement.depreciationAndAmortization, currencySymbol)}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-muted/50">
                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium whitespace-nowrap">Profit before tax</td>
                {incomeStatement?.slice().reverse().map((statement: IncomeStatement) => (
                  <td key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4">
                    {formatCurrencyShort(statement.incomeBeforeTax, currencySymbol)}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-muted/50 bg-gray-100">
                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium">Tax %</td>
                {incomeStatement?.slice().reverse().map((statement: IncomeStatement) => (
                  <td key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4">
                    {formatPercentage((statement.incomeTaxExpense / statement.incomeBeforeTax) * 100)}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-muted/50">
                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium">Net Profit</td>
                {incomeStatement?.slice().reverse().map((statement: IncomeStatement) => (
                  <td key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4">
                    {formatCurrencyShort(statement.netIncome, currencySymbol)}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-muted/50 bg-gray-100">
                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium">
                  EPS in {currencySymbol}
                </td>
                {incomeStatement?.slice().reverse().map((statement: IncomeStatement) => (
                  <td key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4">
                    {statement.eps}
                  </td>
                ))}
              </tr>
              {/* missing dividendsPerShare data */}
              {/* <tr className="border-b hover:bg-muted/50">
                  <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium">
                    Dividend Payout %
                  </td>
                  {incomeStatement?.map((statement: IncomeStatement) => (
                    <td key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4">
                      {formatPercentage((statement.dividendsPerShare/statement.eps)*100)}
                    </td>
                  ))}
                </tr> */}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-3 sm:mt-4 px-4 sm:px-6">
        <div className="border rounded-lg p-3 sm:p-4">
          <h3 className="font-medium mb-2 text-xs">Compounded Sales Growth</h3>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-600">10 Years:</span>
              <span className="text-gray-600">{growthMetrics?.sales.tenYears || '-'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">5 Years:</span>
              <span className="text-gray-600">{growthMetrics?.sales.fiveYears || '-'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">3 Years:</span>
              <span className="text-gray-600">{growthMetrics?.sales.threeYears || '-'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">TTM:</span>
              <span className="text-gray-600">{growthMetrics?.sales.ttm || '-'}</span>
            </div>
          </div>
        </div>

        <div className="border rounded-lg p-3 sm:p-4">
          <h3 className="font-medium mb-2 text-xs">Compounded Profit Growth</h3>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-600">10 Years:</span>
              <span className="text-gray-600">{growthMetrics?.profit.tenYears || '-'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">5 Years:</span>
              <span className="text-gray-600">{growthMetrics?.profit.fiveYears || '-'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">3 Years:</span>
              <span className="text-gray-600">{growthMetrics?.profit.threeYears || '-'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">TTM:</span>
              <span className="text-gray-600">{growthMetrics?.profit.ttm || '-'}</span>
            </div>
          </div>
        </div>

        <div className="border rounded-lg p-3 sm:p-4">
          <h3 className="font-medium mb-2 text-xs">Stock Price CAGR</h3>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-600">10 Years:</span>
              <span className="text-gray-600">-</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">5 Years:</span>
              <span className="text-gray-600">-</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">3 Years:</span>
              <span className="text-gray-600">-</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Last Year:</span>
              <span className="text-gray-600">
                {incomeStatement?.[0] ? formatPercentage((incomeStatement[0].operatingIncome / incomeStatement[0].revenue) * 100) + '%' : '-'}
              </span>
            </div>
          </div>
        </div>

        <div className="border rounded-lg p-3 sm:p-4">
          <h3 className="font-medium mb-2 text-xs">Return on Equity</h3>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-600">10 Years:</span>
              <span className="text-gray-600">-</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">5 Years:</span>
              <span className="text-gray-600">-</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">3 Years:</span>
              <span className="text-gray-600">-</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Last Year:</span>
              <span className="text-gray-600">
                {incomeStatement?.[0] ? formatPercentage((incomeStatement[0].netIncome / incomeStatement[0].revenue) * 100) + '%' : '-'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
} 