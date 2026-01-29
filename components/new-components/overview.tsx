'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import Card from './Card'
import { useStock } from '@/contexts/StockContext'
import { Download, Edit2, Plus } from 'lucide-react'
import { useState } from 'react'

export default function Overview() {

    const params = useParams()
    const tickerName = params.tickername as string
    const { stockData, isIndian, incomeStatement, dividends, balanceSheetStatement, ratios, quote } = useStock()
    const data = stockData?.[0];
    const currencySymbol = isIndian ? '₹' : '$';
    const [showFullDescription, setShowFullDescription] = useState(false);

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

        return `${currencySymbol}${formatted}`;
    }

    function trimDescription(text: String, maxLength: number) {
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength).trim() + '...';
    }

    const formatNumber = (num: number) => {
        return num?.toFixed(2);
    };

    return (
        <Card>
            {/* Header Section */}
            <div className="flex flex-col gap-2 mb-6 sm:mb-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className='flex items-center gap-4'>
                        <div>
                            <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold">{data?.companyName || "-"}</h1>
                            <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-sm mt-1">
                                <Link href={data?.website || "#"} className="text-[#615fff] hover:underline">{data?.companyName}</Link>
                                <div className="flex items-center gap-2">
                                    <span className="text-muted-foreground">{data?.exchange || "-"}:{data?.symbol || "-"}</span>
                                </div>
                            </div>
                        </div>
                        {/* <div className=''>
                            <img 
                                src={data?.image} 
                                alt={data?.companyName} 
                                className="w-20 h-10"
                            />
                        </div> */}
                    </div>
                    {/* <div className="flex flex-wrap items-center gap-2 sm:gap-4 mt-2 sm:mt-0">
                        <button className="flex px-3 py-1.5 sm:px-4 sm:py-2 border rounded-lg text-muted-foreground hover:bg-accent text-xs sm:text-sm font-medium">
                            <Download className='w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2' /><span>EXPORT</span>
                        </button>
                        <button className="flex items-center px-3 py-1.5 sm:px-4 sm:py-2 bg-[#615fff] text-white rounded-lg hover:bg-[#4f4cff] text-xs sm:text-sm font-medium">
                            <Plus className='w-3 h-3 sm:w-4 sm:h-4 mr-1' />FOLLOW
                        </button>
                    </div> */}
                </div>
            </div>
            <div className='grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8'>

                <div className='flex flex-col justify-between border rounded-lg p-3 sm:p-4 col-span-1 lg:col-span-2' >
                    {/* Key Metrics Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8">
                        <div className="space-y-2">
                            <div className="flex justify-between items-center p-2">
                                <span className="text-muted-foreground text-xs sm:text-sm">Market Cap</span>
                                <span className="font-medium text-xs sm:text-sm">{formatCurrencyShort(data?.marketCap || 0, currencySymbol) || "-"}</span>
                            </div>
                            <div className="flex justify-between items-center bg-gray-100 p-2 rounded-lg">
                                <span className="text-muted-foreground text-xs sm:text-sm">Stock P/E</span>
                                <span className="font-medium text-xs sm:text-sm">{formatNumber(data?.price / incomeStatement[0]?.eps) || "-"}</span>
                            </div>
                            <div className="flex justify-between items-center p-2">
                                <span className="text-muted-foreground text-xs sm:text-sm">ROCE</span>
                                <span className="font-medium text-xs sm:text-sm">{formatNumber(ratios[0]?.returnOnCapitalEmployed * 100) || "-"} %</span>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center p-2">
                                <span className="text-muted-foreground text-xs sm:text-sm">Current Price</span>
                                <span className="font-medium text-xs sm:text-sm">{currencySymbol} {data?.price || "-"}</span>
                            </div>
                            <div className="flex justify-between items-center bg-gray-100 p-2 rounded-lg">
                                <span className="text-muted-foreground text-xs sm:text-sm">Book Value</span>
                                <span className="font-medium text-xs sm:text-sm">{currencySymbol} {formatNumber(balanceSheetStatement[0]?.totalEquity / incomeStatement[0]?.weightedAverageShsOut) || "-"}</span>
                            </div>
                            <div className="flex justify-between items-center p-2">
                                <span className="text-muted-foreground text-xs sm:text-sm">ROE</span>
                                <span className="font-medium text-xs sm:text-sm">{formatNumber(ratios[0]?.returnOnEquity) || "-"} %</span>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center p-2">
                                <span className="text-muted-foreground text-xs sm:text-sm">High / Low</span>
                                <span className="font-medium text-xs sm:text-sm">{currencySymbol} {(quote[0]?.yearHigh) || "-"} / {quote[0]?.yearLow || "-"}</span>
                            </div>
                            <div className="flex justify-between items-center bg-gray-100 p-2 rounded-lg">
                                <span className="text-muted-foreground text-xs sm:text-sm">Dividend Yield</span>
                                <span className="font-medium text-xs sm:text-sm">{formatNumber(dividends[0]?.yield) || "-"} %</span>
                            </div>
                            <div className="flex justify-between items-center p-2">
                                <span className="text-muted-foreground text-xs sm:text-sm">Free Cash Flow</span>
                                <span className="font-medium text-xs sm:text-sm">{formatCurrencyShort(ratios[0]?.freeCashFlowToEquity, currencySymbol) || "-"}</span>
                            </div>
                        </div>
                    </div>

                    {/* Add Ratio Section */}
                    {/* <div className="">
                        <div className="flex items-center justify-between">
                            <span className="text-xs sm:text-sm">Add ratio to table</span>
                        </div>
                        <div className='flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 justify-between mt-2'>
                            <input
                                type="text"
                                placeholder="eg. Promoter holding"
                                className="w-full sm:w-[55%] p-2 border border-gray-300 rounded-lg bg-background text-xs sm:text-sm"
                            />
                            <button className="flex items-center text-[#615fff] hover:underline text-xs sm:text-sm tracking-wide font-medium mt-2 sm:mt-0">
                                <Edit2 className='w-3 h-3 mr-1' />EDIT RATIOS
                            </button>
                        </div>
                    </div> */}
                </div>

                <div className="mt-4 sm:mt-0">
                    {/* About Section */}
                    <div className="space-y-4">
                        <h2 className="text-xs sm:text-sm font-semibold">ABOUT</h2>
                        <div className='overflow-y-auto max-h-[200px]'>
                            <p className="text-muted-foreground text-xs sm:text-sm">
                                {data?.description}
                            </p>
                        </div>
                        {/* <h2 className="text-xs sm:text-sm font-semibold">KEY POINTS</h2>
                        <div className="space-y-2">
                            <p className="text-muted-foreground text-xs sm:text-sm">
                                IPHONE SEGMENT (~52% of revenues) - Primary revenue driver with consistent growth
                            </p>
                            <button className="text-[#615fff] hover:underline text-xs sm:text-sm">READ MORE →</button>
                        </div> */}
                    </div>
                </div>
            </div>
        </Card>
    )
}
