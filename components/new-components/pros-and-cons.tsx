'use client';

import { useEffect, useMemo, useState } from "react";
import Card from "./Card";
import prosConsData from "@/components/pros-cons.json";
import { useStock } from "@/contexts/StockContext";

function evaluateRule(value: number, condition: string, target: number): boolean {
    switch (condition) {
        case ">": return value > target;
        case "<": return value < target;
        case "==": return value === target;
        default: return false;
    }
}

function getProsCons(data: Record<string, any>, config: typeof prosConsData) {
    const pros: string[] = [];
    const cons: string[] = [];

    for (const rule of config.pros) {
        const val = data[rule.key];
        if (val !== undefined && evaluateRule(val, rule.condition, rule.value)) {
            pros.push(rule.text);
        }
    }

    for (const rule of config.cons) {
        const val = data[rule.key];
        if (val !== undefined && evaluateRule(val, rule.condition, rule.value)) {
            cons.push(rule.text);
        }
    }

    return { pros, cons };
}

export default function ProsAndCons() {
    const { ratios, dividends, stockData, incomeStatement } = useStock();

    const stock = useMemo(()=>({
        returnOnEquity: ratios[0]?.returnOnEquity,
        returnOnCapitalEmployed: ratios[0]?.returnOnCapitalEmployed,
        incomeQuality: ratios[0]?.incomeQuality,
        cashConversionCycle: ratios[0]?.cashConversionCycle,
        yield: dividends?.slice(0, 4).reduce((acc: number, d: any) => acc + d.yield, 0) ?? 0,
        pe_ratio: stockData[0]?.price/incomeStatement[0]?.eps,
        stockBasedCompensationToRevenue: ratios[0]?.stockBasedCompensationToRevenue,
        capexToOperatingCashFlow: ratios[0]?.capexToOperatingCashFlow,
        currentRatio: ratios[0]?.currentRatio,
        daysOfSalesOutstanding: ratios[0]?.daysOfSalesOutstanding,
        netDebtToEBITDA: ratios[0]?.netDebtToEBITDA,
        returnOnAssets: ratios[0]?.returnOnAssets,
        freeCashFlowToEquity: ratios[0]?.freeCashFlowToEquity,
        grahamNetNet: ratios[0]?.grahamNetNet,
    }),[ratios,dividends])
    const [pros, setPros] = useState<string[]>([]);
    const [cons, setCons] = useState<string[]>([]);

    useEffect(() => {
        console.log("Evaluating stock: ", stock)
        if (stock) {
            const { pros, cons } = getProsCons(stock, prosConsData);
            setPros(pros);
            setCons(cons);
        }
    }, [stock]);

    return (
        <Card>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {/* Pros Card */}
                <div className="rounded-lg border border-emerald-200 p-4 sm:p-6 bg-emerald-50">
                    <h3 className="font-semibold text-sm sm:text-base mb-3 sm:mb-4 tracking-widest">PROS</h3>
                    <ul className="space-y-2">
                        {pros.length > 0 ? pros.map((pro, index) => (
                            <li key={index} className="text-muted-foreground text-xs sm:text-sm">• {pro}</li>
                        )) : <li className="text-xs text-muted-foreground">No major positives</li>}
                    </ul>
                </div>

                {/* Cons Card */}
                <div className="rounded-lg border border-red-200 p-4 sm:p-6 bg-red-50">
                    <h3 className="font-semibold text-sm sm:text-base mb-3 sm:mb-4 tracking-widest">CONS</h3>
                    <ul className="space-y-2">
                        {cons.length > 0 ? cons.map((con, index) => (
                            <li key={index} className="text-muted-foreground text-xs sm:text-sm">• {con}</li>
                        )) : <li className="text-xs text-muted-foreground">No major concerns</li>}
                    </ul>
                </div>
            </div>
        </Card>
    );
}
