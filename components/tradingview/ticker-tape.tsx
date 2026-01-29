'use client'

import * as React from 'react'
import { useRef, useEffect } from 'react'
import Script from 'next/script'

export function TickerTape() {
  const container = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!container.current) return

    const script = document.createElement('script')
    script.src =
      'https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js'
    script.async = true
    script.innerHTML = JSON.stringify({
      symbols: [
        {
          proName: 'FOREXCOM:SPXUSD',
          title: 'S&P 500 ($)'
        },
        {
          proName: 'BSE:SENSEX',
          title: 'Sensex (₹)'
        },
        {
          proName: 'NASDAQ:AAPL',
          title: 'Apple ($)'
        },
        {
          proName: 'BSE:RELIANCE',
          title: 'Reliance (₹)'
        },
        {
          proName: 'NASDAQ:MSFT',
          title: 'Microsoft ($)'
        },
        {
          proName: 'BSE:TCS',
          title: 'TCS (₹)'
        },
        {
          proName: 'NASDAQ:GOOGL',
          title: 'Google ($)'
        },
        {
          proName: 'BSE:HDFCBANK',
          title: 'HDFC Bank (₹)'
        },
        {
          proName: 'NASDAQ:TSLA',
          title: 'Tesla ($)'
        },
        {
          proName: 'BSE:INFY',
          title: 'Infosys (₹)'
        },
        {
          proName: 'NASDAQ:META',
          title: 'Meta ($)'
        },
        {
          proName: 'BSE:TATASTEEL',
          title: 'Tata Steel (₹)'
        },
        {
          proName: 'NASDAQ:NVDA',
          title: 'NVIDIA ($)'
        },
        {
          proName: 'BSE:WIPRO',
          title: 'Wipro (₹)'
        },
        {
          proName: 'BITSTAMP:BTCUSD',
          title: 'Bitcoin ($)'
        },
        {
          proName: 'FX_IDC:USDINR',
          title: '1$ = ₹'
        }
      ],
      showSymbolLogo: true,
      isTransparent: true,
      displayMode: 'adaptive',
      colorTheme: 'light',
      locale: 'en'
    })

    container.current.appendChild(script)

    return () => {
      if (container.current) {
        const scriptElement = container.current.querySelector('script')
        if (scriptElement) {
          container.current.removeChild(scriptElement)
        }
      }
    }
  }, [])

  return (
    <div
      className="tradingview-widget-container mb-2 md:min-h-20 min-h-28"
      ref={container}
    >
      <div className="tradingview-widget-container__widget"></div>
      <div className="tradingview-widget-copyright flex justify-end mr-2">
        <a
          href="https://www.tradingview.com/"
          rel="noopener nofollow"
          target="_blank"
          className="justify-end text-right"
        >
        </a>
      </div>
    </div>
  )
}
