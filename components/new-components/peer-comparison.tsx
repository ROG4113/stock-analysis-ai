'use client'

import { Settings } from "lucide-react";
import Card from "./Card"
import { useStock } from "@/contexts/StockContext";

function formatCurrencyShort(amount: number, currencySymbol: string="") {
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

interface CompanyData {
    companyName: string;
    price: number;
    cmpRs: number;
    pe: number;
    mktCap: number;
    divYldPercent: number;
    npQtrRsCr: number;
    qtrProfitVarPercent: number;
    salesQtrRsCr: number;
    qtrSalesVarPercent: number;
    rocePercent: number;
}

interface PeerComparisonProps {
    sector: string;
    industry: string;
    companies: CompanyData[];
    currentCompany: string;
}

export default function PeerComparison() {
    const { stockData, peerComparision, isIndian } = useStock();
    const currencySymbol = isIndian ? '₹' : '$';

    return (
        <Card style="!px-0">
            <div className="space-y-3 sm:space-y-4">
                {/* Header */}
                <div className="px-4 sm:px-6">
                    <h2 className="text-xl sm:text-2xl font-medium">Peer comparison</h2>
                </div>

                {/* Sector and Industry */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center px-4 sm:px-6 gap-3 sm:gap-0">
                    <div className="flex flex-wrap gap-3 sm:gap-8">
                        <div className="flex gap-1 sm:gap-2">
                            <span className="text-xs sm:text-sm text-muted-foreground">Sector:</span>
                            <span className="text-xs sm:text-sm text-[#615fff] hover:underline cursor-pointer">{stockData[0]?.sector}</span>
                        </div>
                        <div className="flex gap-1 sm:gap-2">
                            <span className="text-xs sm:text-sm text-muted-foreground">Industry:</span>
                            <span className="text-xs sm:text-sm text-[#615fff] hover:underline cursor-pointer">{stockData[0]?.industry}</span>
                        </div>
                    </div> 
                    <div>
                        <button className="border border-[#615fff] text-[#615fff] hover:bg-[#f0f0ff] px-2 sm:px-3 py-1 rounded-lg flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                            <Settings className="w-3 h-3" />EDIT COLUMNS
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <div className="min-w-[800px]">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b">
                                    <th className="text-left py-1.5 sm:py-2 px-2 sm:px-4 font-medium text-xs text-muted-foreground">S.No.</th>
                                    <th className="text-left py-1.5 sm:py-2 px-2 sm:px-4 font-medium text-xs text-muted-foreground">Name</th>
                                    <th className="text-right py-1.5 sm:py-2 px-2 sm:px-4 font-medium text-xs text-muted-foreground">CMP ({currencySymbol})</th>
                                    <th className="text-right py-1.5 sm:py-2 px-2 sm:px-4 font-medium text-xs text-muted-foreground">P/E</th>
                                    <th className="text-right py-1.5 sm:py-2 px-2 sm:px-4 font-medium text-xs text-muted-foreground">Mar Cap</th>
                                    <th className="text-right py-1.5 sm:py-2 px-2 sm:px-4 font-medium text-xs text-muted-foreground">Div Yld %</th>
                                    {/* <th className="text-right py-1.5 sm:py-2 px-2 sm:px-4 font-medium text-xs text-muted-foreground">NP Qtr ({currencySymbol})</th> */}
                                    <th className="text-right py-1.5 sm:py-2 px-2 sm:px-4 font-medium text-xs text-muted-foreground">Shares Outstanding</th>
                                    <th className="text-right py-1.5 sm:py-2 px-2 sm:px-4 font-medium text-xs text-muted-foreground">Sales Qtr ({currencySymbol})</th>
                                    {/* <th className="text-right py-1.5 sm:py-2 px-2 sm:px-4 font-medium text-xs text-muted-foreground">Qtr Sales Var %</th> */}
                                    <th className="text-right py-1.5 sm:py-2 px-2 sm:px-4 font-medium text-xs text-muted-foreground">ROCE %</th>
                                </tr>
                            </thead>
                            <tbody className="w-full" >
                                {peerComparision.slice(0, 7).map((company: CompanyData, index: number) => (
                                    <tr
                                        key={`${index}`}
                                        className={`border-b hover:bg-muted/50 ${index % 2 ? "" : "bg-gray-100"}`}
                                    >
                                        <td className="py-1.5 sm:py-2 px-2 sm:px-4 text-xs">{index + 1}</td>
                                        <td className="py-1.5 sm:py-2 px-2 sm:px-4">
                                            <span className={` text-xs text-[#615fff] hover:underline cursor-pointer`}>
                                                {company.companyName}
                                            </span>
                                        </td>
                                        <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4 text-xs">{company?.price?.toFixed(2) || "N/A"}</td>
                                        <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4 text-xs">{company?.pe?.toFixed(2) || "N/A"}</td>
                                        <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4 text-xs">{formatCurrencyShort(company?.mktCap, currencySymbol) || "N/A"}</td>
                                        <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4 text-xs">{company?.divYldPercent?.toFixed(2) || "N/A"}</td>
                                        {/* <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4 text-xs">{company?.npQtrRsCr?.toFixed(2) || "N/A"}</td> */}
                                        <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4 text-xs">{formatCurrencyShort(company?.mktCap/company?.price) || "N/A"}</td>
                                        <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4 text-xs">{company?.salesQtrRsCr?.toFixed(2) || "N/A"}</td>
                                        {/* <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4 text-xs">{company?.qtrSalesVarPercent?.toFixed(2) || "N/A"}</td> */}
                                        <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4 text-xs">{company?.rocePercent?.toFixed(2) || "N/A"}</td>
                                    </tr>
                                ))}
                                {/* Median Row */}
                                <tr className="border-b bg-muted/10">
                                    <td colSpan={2} className="py-1.5 sm:py-2 px-2 sm:px-4 text-xs">Median: {peerComparision.length} Co.</td>
                                    <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4 text-xs">{formatCurrencyShort((peerComparision?.reduce((acc: number, curr: CompanyData) => acc + curr.price, 0) / peerComparision?.length), currencySymbol) || "N/A"}</td>
                                    <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4 text-xs">{(peerComparision?.reduce((acc: number, curr: CompanyData) => acc + curr.pe, 0) / peerComparision?.length).toFixed(2) || "N/A"}</td>
                                    <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4 text-xs">{formatCurrencyShort((peerComparision?.reduce((acc: number, curr: CompanyData) => acc + curr.mktCap, 0) / peerComparision?.length), currencySymbol) || "N/A"}</td>
                                    <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4 text-xs">{(peerComparision?.reduce((acc: number, curr: CompanyData) => acc + curr.divYldPercent, 0) / peerComparision?.length).toFixed(2) || "N/A"}</td>
                                    {/* <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4 text-xs">{(peerComparision?.reduce((acc: number, curr: CompanyData) => acc + curr.npQtrRsCr, 0) / peerComparision?.length).toFixed(2) || "N/A"}</td> */}
                                    <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4 text-xs">{formatCurrencyShort(peerComparision?.reduce((acc: number, curr: CompanyData) => acc + curr.mktCap/curr.price, 0) / peerComparision?.length) || "N/A"}</td>
                                    <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4 text-xs">{(peerComparision?.reduce((acc: number, curr: CompanyData) => acc + curr.salesQtrRsCr, 0) / peerComparision?.length).toFixed(2) || "N/A"}</td>
                                    {/* <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4 text-xs">{(peerComparision?.reduce((acc: number, curr: CompanyData) => acc + curr.qtrSalesVarPercent, 0) / peerComparision?.length).toFixed(2) || "N/A"}</td> */}
                                    <td className="text-right py-1.5 sm:py-2 px-2 sm:px-4 text-xs">{(peerComparision?.reduce((acc: number, curr: CompanyData) => acc + curr.rocePercent, 0) / peerComparision?.length).toFixed(2) || "N/A"}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Search Input */}
                {/* <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 px-4 sm:px-6">
                    <span className="text-xs text-muted-foreground">Detailed Comparison with:</span>
                    <input
                        type="text"
                        placeholder="eg. Nvidia"
                        className="border rounded-lg px-3 py-1.5 text-xs bg-background w-full sm:w-auto"
                    />
                </div> */}
            </div>
        </Card>
    )
} 