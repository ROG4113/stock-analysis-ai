import React, { useMemo, useState } from 'react';
import { LineChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import Card from './Card';
import { useStock } from '@/contexts/StockContext';

interface StockDataPoint {
    symbol: string | null;
    date: string;
    open: number | null;
    high: number | null;
    low: number | null;
    close: number | null;
    volume: number | null;
    change: number | null;
    changePercent: number | null;
    vwap: number | null;
}

const timeRanges = [
    { label: '1M', days: 22 },
    { label: '6M', days: 132 },
    { label: '1Yr', days: 252 },
    { label: '3Yr', days: 756 },
    { label: '5Yr', days: 1260 },
    { label: '10Yr', days: 2520 },
    { label: 'Max', days: 5000 },
];

function calculateDMA(data: StockDataPoint[], period: number): (number | null)[] {
    const result: (number | null)[] = [];
    for (let i = 0; i < data.length; i++) {
        if (i < period - 1) {
            result.push(null);
        } else {
            const sum = data.slice(i - period + 1, i + 1).reduce((acc, cur) => acc + (cur.close ?? 0), 0);
            result.push(sum / period);
        }
    }
    return result;
}

export default function StockPriceVolumeChart() {
    const [show50DMA, setShow50DMA] = useState(true);
    const [show200DMA, setShow200DMA] = useState(false);
    const [showVolume, setShowVolume] = useState(true);
    const [selectedRange, setSelectedRange] = useState('1Yr');
    const { historicalMarketCapitalization, isIndian } = useStock();

    const currencySymbol = isIndian ? '₹' : '$';

    // Transform historicalMarketCapitalization to chart format
    const chartData: StockDataPoint[] = useMemo(() =>
        (historicalMarketCapitalization || []).map((d: any) => ({
            symbol: d.symbol ?? null,
            date: d.date,
            open: d.open ?? null,
            high: d.high ?? null,
            low: d.low ?? null,
            close: d.close ?? null,
            volume: d.volume ?? null,
            change: d.change ?? null,
            changePercent: d.changePercent ?? null,
            vwap: d.vwap ?? null,
        })),
        [historicalMarketCapitalization]
    );

    // Sort data by date ascending
    const sortedData = useMemo(() =>
        [...chartData].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
        [chartData]
    );

    // Calculate DMAs
    const dma50 = useMemo(() => calculateDMA(sortedData, 50), [sortedData]);
    const dma200 = useMemo(() => calculateDMA(sortedData, 200), [sortedData]);

    // Merge DMAs into data
    const mergedData = useMemo(() =>
        sortedData.map((d, i) => ({
            ...d,
            dma50: dma50[i],
            dma200: dma200[i],
        })),
        [sortedData, dma50, dma200]
    );

    // Filter by selected range
    const rangeDays = timeRanges.find(r => r.label === selectedRange)?.days || 252;
    const filteredData = useMemo(() =>
        rangeDays === Infinity ? mergedData : mergedData.slice(-rangeDays),
        [mergedData, rangeDays]
    );

    return (
        <Card>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-0">
                <div className="flex flex-col gap-1 px-6 py-5 sm:py-6">
                    <h2 className="text-xl sm:text-2xl font-medium">Sales Performance</h2>
                    <p className="text-xs text-muted-foreground">Interactive chart with price, volume, and moving averages</p>
                </div>
                <div className="flex flex-wrap gap-2 px-6 py-4 sm:py-6">
                    {timeRanges.map(range => (
                        <button
                            key={range.label}
                            className={`px-3 py-1.5 rounded-md border text-xs font-medium transition-all duration-200 hover:bg-gray-50 dark:hover:bg-zinc-800 ${
                                selectedRange === range.label 
                                    ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800' 
                                    : 'bg-white dark:bg-zinc-900 border-gray-200 dark:border-zinc-700 text-gray-600 dark:text-gray-300'
                            }`}
                            onClick={() => setSelectedRange(range.label)}
                        >
                            {range.label}
                        </button>
                    ))}
                </div>
            </div>
            <div className="px-2 sm:p-6">
                <div className="flex flex-wrap gap-4 mb-4">
                    <label className="flex items-center gap-2 text-xs cursor-pointer group">
                        <input 
                            type="checkbox" 
                            checked={show50DMA} 
                            onChange={() => setShow50DMA(v => !v)}
                            className="w-3.5 h-3.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 transition-colors duration-200"
                        />
                        <span className="text-gray-600 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors duration-200">50 DMA</span>
                    </label>
                    <label className="flex items-center gap-2 text-xs cursor-pointer group">
                        <input 
                            type="checkbox" 
                            checked={show200DMA} 
                            onChange={() => setShow200DMA(v => !v)}
                            className="w-3.5 h-3.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 transition-colors duration-200"
                        />
                        <span className="text-gray-600 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors duration-200">200 DMA</span>
                    </label>
                    <label className="flex items-center gap-2 text-xs cursor-pointer group">
                        <input 
                            type="checkbox" 
                            checked={showVolume} 
                            onChange={() => setShowVolume(v => !v)}
                            className="w-3.5 h-3.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 transition-colors duration-200"
                        />
                        <span className="text-gray-600 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors duration-200">Volume</span>
                    </label>
                </div>
                <div className="w-full h-[350px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={filteredData} margin={{ top: 20, right: 0, left: 0, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                            <XAxis
                                dataKey="date"
                                tickFormatter={value => {
                                    const date = new Date(value);
                                    if (["1Yr", "3Yr", "5Yr", "10Yr", "Max"].includes(selectedRange)) {
                                        return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
                                    } else {
                                        return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
                                    }
                                }}
                                minTickGap={20}
                                tick={{ fontSize: 12, fill: '#6b7280' }}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                yAxisId="left"
                                orientation="left"
                                tickFormatter={value => `${currencySymbol}${value}`}
                                tick={{ fontSize: 12, fill: '#6b7280' }}
                                tickLine={false}
                                axisLine={false}
                                domain={['auto', 'auto']}
                            />
                            {showVolume && (
                                <YAxis
                                    yAxisId="right"
                                    orientation="right"
                                    tickFormatter={value => `${(value / 1_000_000).toFixed(0)}M`}
                                    tick={{ fontSize: 12, fill: '#6b7280' }}
                                    tickLine={false}
                                    axisLine={false}
                                    domain={[0, 'auto']}
                                />
                            )}
                            <Tooltip
                                formatter={(value: any, name: string) => {
                                    if (name === 'close') return [`${currencySymbol}${value}`, 'Close'];
                                    if (name === 'dma50') return [`${currencySymbol}${value?.toFixed(2)}`, '50 DMA'];
                                    if (name === 'dma200') return [`${currencySymbol}${value?.toFixed(2)}`, '200 DMA'];
                                    if (name === 'volume') return [`${(value / 1_000_000).toFixed(2)}M`, 'Volume'];
                                    return [value, name];
                                }}
                                labelFormatter={label => new Date(label).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                contentStyle={{
                                    backgroundColor: 'white',
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '0.5rem',
                                    padding: '0.75rem',
                                    fontSize: '0.875rem',
                                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)'
                                }}
                                cursor={{ stroke: '#e5e7eb', strokeWidth: 1 }}
                            />
                            <Legend 
                                verticalAlign="top" 
                                height={36}
                                wrapperStyle={{
                                    paddingTop: '0.5rem',
                                    fontSize: '0.75rem'
                                }}
                            />
                            <Line
                                type="monotone"
                                dataKey="close"
                                name="Close Price"
                                stroke="#4f46e5"
                                strokeWidth={2}
                                dot={false}
                                yAxisId="left"
                                activeDot={{ r: 4, strokeWidth: 0 }}
                            />
                            {show50DMA && (
                                <Line
                                    type="monotone"
                                    dataKey="dma50"
                                    name="50 DMA"
                                    stroke="#22c55e"
                                    strokeWidth={2}
                                    dot={false}
                                    yAxisId="left"
                                    activeDot={{ r: 4, strokeWidth: 0 }}
                                />
                            )}
                            {show200DMA && (
                                <Line
                                    type="monotone"
                                    dataKey="dma200"
                                    name="200 DMA"
                                    stroke="#f59e42"
                                    strokeWidth={2}
                                    dot={false}
                                    yAxisId="left"
                                    activeDot={{ r: 4, strokeWidth: 0 }}
                                />
                            )}
                            {showVolume && (
                                <Bar
                                    dataKey="volume"
                                    name="Volume"
                                    yAxisId="right"
                                    fill="#a5b4fc"
                                    barSize={8}
                                    opacity={0.7}
                                    radius={[2, 2, 0, 0]}
                                />
                            )}
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </Card>
    );
} 