'use client'

import React from 'react'
import Card from './Card'
import { useStock } from '@/contexts/StockContext'

export default function Documents() {
  const { news, secFilings } = useStock()
  const [activeTab, setActiveTab] = React.useState<'Recent' | 'Important' | 'Search' | 'All'>('Recent')
  const [fullNews, setFullNews] = React.useState(false);

  return (
    <Card>
      <h2 className="text-xl sm:text-2xl font-medium mb-3 sm:mb-4">Documents</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {/* News Section */}
        <div className="border rounded-lg p-3 sm:p-4 lg:col-span-2">
          <h3 className="font-medium mb-2 sm:mb-3 text-sm sm:text-base">News</h3>
          {/* <div className="flex flex-wrap gap-1 sm:gap-2 mb-2 sm:mb-3 text-xs sm:text-sm">
            <button
              onClick={() => setActiveTab('Recent')}
              className={`${activeTab === 'Recent' ? 'text-[#615fff]' : 'text-gray-600'}`}
            >
              Recent
            </button>
            <button
              onClick={() => setActiveTab('Important')}
              className={`${activeTab === 'Important' ? 'text-[#615fff]' : 'text-gray-600'}`}
            >
              Important
            </button>
            <button
              onClick={() => setActiveTab('Search')}
              className={`${activeTab === 'Search' ? 'text-[#615fff]' : 'text-gray-600'}`}
            >
              Search
            </button>
            <button
              onClick={() => setActiveTab('All')}
              className={`${activeTab === 'All' ? 'text-[#615fff]' : 'text-gray-600'}`}
            >
              All
            </button>
          </div> */}
          <div className="space-y-2 sm:space-y-3 overflow-y-auto max-h-[200px]">
            {news && news.map((item: any, index: number) => (
              <div key={index}>
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-[#615fff] hover:underline text-xs sm:text-sm">
                  {item.title}
                </a>
                <p className="text-xs text-gray-500">
                  {new Date(item.publishedDate).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric'
                  })} - {item.publisher}
                </p>
                <hr className="my-2 border-gray-200"></hr>
              </div>
            ))}
          </div>
        </div>

        {/* Annual Reports Section */}
        <div className="border rounded-lg p-3 sm:p-4">
          <h3 className="font-medium mb-2 sm:mb-3 text-sm sm:text-base">SEC Filings</h3>
          <div className="space-y-2 sm:space-y-3 max-h-[300px] overflow-y-auto">
            {secFilings && secFilings.map((item: any, index: number) => (
              <div key={index}>
                <a href={item.finalLink} className="text-[#615fff] hover:underline text-xs sm:text-sm">{new Date(item.filingDate).toLocaleDateString('en-us', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric'
                })}</a>
                <p className="text-xs text-gray-500">{item.formType}</p>
                <hr className="my-2 border-gray-200"></hr>
              </div>
            ))}
          </div>
        </div>

        {/* Credit Ratings Section */}
        {/* <div className="border rounded-lg p-3 sm:p-4">
            <h3 className="font-medium mb-2 sm:mb-3 text-sm sm:text-base">Credit ratings</h3>
            <div className="space-y-2 sm:space-y-3">
              <div>
                <a href="#" className="text-[#615fff] hover:underline text-xs sm:text-sm">Rating update</a>
                <p className="text-xs text-gray-500">20 Feb from crisil</p>
              </div>
              <div>
                <a href="#" className="text-[#615fff] hover:underline text-xs sm:text-sm">Rating update</a>
                <p className="text-xs text-gray-500">7 Oct 2024 from crisil</p>
              </div>
              <div>
                <a href="#" className="text-[#615fff] hover:underline text-xs sm:text-sm">Rating update</a>
                <p className="text-xs text-gray-500">17 Oct 2023 from crisil</p>
              </div>
              <div>
                <a href="#" className="text-[#615fff] hover:underline text-xs sm:text-sm">Rating update</a>
                <p className="text-xs text-gray-500">4 Nov 2022 from crisil</p>
              </div>
            </div>
          </div> */}

        {/* Concalls Section */}
        {/* <div className="border rounded-lg p-3 sm:p-4">
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <h3 className="font-medium text-sm sm:text-base">Concalls</h3>
              <button className="text-xs text-[#615fff] hover:underline">Add Missing</button>
            </div>
            <div className="space-y-2 sm:space-y-3">
              <div>
                <p className="text-xs sm:text-sm">Feb 2025</p>
                <div className="flex flex-wrap gap-1 sm:gap-2 mt-1">
                  <button className="text-xs text-[#615fff] border border-[#615fff] rounded px-1.5 sm:px-2 py-0.5 hover:bg-[#f0f0ff]">
                    Transcript
                  </button>
                  <button className="text-xs text-[#615fff] border border-[#615fff] rounded px-1.5 sm:px-2 py-0.5 hover:bg-[#f0f0ff]">
                    Notes
                  </button>
                  <button className="text-xs text-[#615fff] border border-[#615fff] rounded px-1.5 sm:px-2 py-0.5 hover:bg-[#f0f0ff]">
                    PPT
                  </button>
                </div>
              </div>
              <div>
                <p className="text-xs sm:text-sm">Aug 2024</p>
                <div className="flex flex-wrap gap-1 sm:gap-2 mt-1">
                  <button className="text-xs text-[#615fff] border border-[#615fff] rounded px-1.5 sm:px-2 py-0.5 hover:bg-[#f0f0ff]">
                    Transcript
                  </button>
                  <button className="text-xs text-[#615fff] border border-[#615fff] rounded px-1.5 sm:px-2 py-0.5 hover:bg-[#f0f0ff]">
                    Notes
                  </button>
                  <button className="text-xs text-[#615fff] border border-[#615fff] rounded px-1.5 sm:px-2 py-0.5 hover:bg-[#f0f0ff]">
                    PPT
                  </button>
                </div>
              </div>
              <div>
                <p className="text-xs sm:text-sm">Feb 2024</p>
                <div className="flex flex-wrap gap-1 sm:gap-2 mt-1">
                  <button className="text-xs text-[#615fff] border border-[#615fff] rounded px-1.5 sm:px-2 py-0.5 hover:bg-[#f0f0ff]">
                    Transcript
                  </button>
                  <button className="text-xs text-[#615fff] border border-[#615fff] rounded px-1.5 sm:px-2 py-0.5 hover:bg-[#f0f0ff]">
                    Notes
                  </button>
                  <button className="text-xs text-[#615fff] border border-[#615fff] rounded px-1.5 sm:px-2 py-0.5 hover:bg-[#f0f0ff]">
                    PPT
                  </button>
                </div>
              </div>
            </div>
          </div> */}
      </div>
    </Card>
  )
} 