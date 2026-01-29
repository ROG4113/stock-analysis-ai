"use client"; 

import React from "react";
import Card from "./Card";
import { useStock } from "@/contexts/StockContext";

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
}

export default function QuarterlyResultsTable() {
    const { isIndian, incomeStatement } = useStock();
    const currencySymbol = isIndian ? '₹' : '$';

    // Format percentage with 2 decimal places
    const formatPercentage = (num: number) => {
        return num.toFixed(2);
    };

    console.log("incomeStatement", incomeStatement);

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

    return (
        <Card style="!px-0">
            {/* Title and Subtitle */}
            <div className="flex justify-between items-center mb-3 sm:mb-4">
                <div className="px-4 sm:px-6 flex flex-col gap-2 sm:gap-4">
                    <h2 className="text-xl sm:text-2xl font-medium">Quarterly Results</h2>
                    <p className="text-xs sm:text-sm text-gray-500">Figures in {currencySymbol}</p>
                </div>
            </div>

            {/* Horizontal scroll container */}
            <div className="overflow-x-auto">
                <div className="min-w-[800px]">
                    <table className="w-full text-xs">
                        {/* Table Header */}
                        <thead>
                            <tr className="border-b">
                                <th className="text-left py-1.5 sm:py-2 px-2 sm:px-4 font-medium text-muted-foreground whitespace-nowrap">
                                    Particulars
                                </th>
                                {incomeStatement?.slice().reverse().map((statement: IncomeStatement) => (
                                    <th key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4 font-medium text-muted-foreground whitespace-nowrap">
                                        {new Date(statement.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        {/* Table Body */}
                        <tbody>
                            {/* Sales */}
                            <tr className="border-b hover:bg-muted/50 bg-gray-100">
                                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium">Sales</td>
                                {incomeStatement?.slice().reverse().map((statement: IncomeStatement) => (
                                    <td key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4">
                                        {formatCurrencyShort(statement.revenue, currencySymbol)}
                                    </td>
                                ))}
                            </tr>

                            {/* Expenses */}
                            <tr className="border-b hover:bg-muted/50">
                                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium">Expenses</td>
                                {incomeStatement?.slice().reverse().map((statement: IncomeStatement) => (
                                    <td key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4">
                                        {formatCurrencyShort(statement.costAndExpenses, currencySymbol)}
                                    </td>
                                ))}
                            </tr>

                            {/* Operating Income */}
                            <tr className="border-b hover:bg-muted/50 bg-gray-100">
                                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium">Operating Income</td>
                                {incomeStatement?.slice().reverse().map((statement: IncomeStatement) => (
                                    <td key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4">
                                        {formatCurrencyShort(statement.operatingIncome, currencySymbol)}
                                    </td>
                                ))}
                            </tr>

                            {/* OPM % */}
                            <tr className="border-b hover:bg-muted/50">
                                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium">OPM %</td>
                                {incomeStatement?.slice().reverse().map((statement: IncomeStatement) => (
                                    <td key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4">
                                        {formatPercentage((statement.operatingIncome / statement.revenue) * 100)}
                                    </td>
                                ))}
                            </tr>

                            {/* Other Income */}
                            <tr className="border-b hover:bg-muted/50 bg-gray-100">
                                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium">Other Income</td>
                                {incomeStatement?.slice().reverse().map((statement: IncomeStatement) => (
                                    <td key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4">
                                        {formatCurrencyShort(statement.totalOtherIncomeExpensesNet, currencySymbol)}
                                    </td>
                                ))}
                            </tr>

                            {/* Interest */}
                            <tr className="border-b hover:bg-muted/50">
                                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium">Interest</td>
                                {incomeStatement?.slice().reverse().map((statement: IncomeStatement) => (
                                    <td key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4">
                                        {formatPercentage((statement.interestExpense / statement.revenue) * 100)}
                                    </td>
                                ))}
                            </tr>

                            {/* Depreciation */}
                            <tr className="border-b hover:bg-muted/50 bg-gray-100">
                                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium">Depreciation</td>
                                {incomeStatement?.slice().reverse().map((statement: IncomeStatement) => (
                                    <td key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4">
                                        {formatCurrencyShort(statement.depreciationAndAmortization, currencySymbol)}
                                    </td>
                                ))}
                            </tr>

                            {/* Profit before tax */}
                            <tr className="border-b hover:bg-muted/50">
                                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium whitespace-nowrap">Profit before tax</td>
                                {incomeStatement?.slice().reverse().map((statement: IncomeStatement) => (
                                    <td key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4">
                                        {formatCurrencyShort(statement.incomeBeforeTax, currencySymbol)}
                                    </td>
                                ))}
                            </tr>

                            {/* Tax % */}
                            <tr className="border-b hover:bg-muted/50 bg-gray-100">
                                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium">Tax %</td>
                                {incomeStatement?.slice().reverse().map((statement: IncomeStatement) => (
                                    <td key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4">
                                        {formatPercentage((statement.incomeTaxExpense / statement.incomeBeforeTax) * 100)}
                                    </td>
                                ))}
                            </tr>

                            {/* Net Profit */}
                            <tr className="border-b hover:bg-muted/50">
                                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium">Net Profit</td>
                                {incomeStatement?.slice().reverse().map((statement: IncomeStatement) => (
                                    <td key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4">
                                        {formatCurrencyShort(statement.netIncome, currencySymbol)}
                                    </td>
                                ))}
                            </tr>

                            {/* EPS in Rs */}
                            <tr className="border-b hover:bg-muted/50 bg-gray-100">
                                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium">
                                    EPS in {currencySymbol}
                                </td>
                                {incomeStatement?.slice().reverse().map((statement: IncomeStatement) => (
                                    <td key={statement.date} className="text-right py-1.5 sm:py-2 px-2 sm:px-4">
                                        {formatCurrencyShort(statement.eps, currencySymbol)}
                                    </td>
                                ))}
                            </tr>

                            {/* Raw PDF
                            <tr className="border-b hover:bg-muted/50">
                                <td className="py-1.5 sm:py-2 px-2 sm:px-4 font-medium">
                                    Raw PDF
                                </td>
                                {[
                                    "Dec 2021", "Mar 2022", "Jun 2022", "Sep 2022",
                                    "Dec 2022", "Mar 2023", "Jun 2023", "Sep 2023",
                                    "Dec 2023", "Mar 2024", "Jun 2024", "Sep 2024",
                                    "Dec 2024"
                                ].map((quarter) => (
                                    <td key={quarter} className="text-right py-1.5 sm:py-2 px-2 sm:px-4 self-center">
                                        <a
                                            href="#"
                                            className="text-[#615fff] hover:text-[#4f4cff]"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="16"
                                                height="16"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                                <polyline points="14 2 14 8 20 8" />
                                                <line x1="12" y1="18" x2="12" y2="12" />
                                                <line x1="9" y1="15" x2="15" y2="15" />
                                            </svg>
                                        </a>
                                    </td>
                                ))}
                            </tr> */}
                        </tbody>
                    </table>
                </div>
            </div>
        </Card>
    );
}
