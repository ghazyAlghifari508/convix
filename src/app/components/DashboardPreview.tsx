import React from 'react';
import { TrendingDown, TrendingUp, ChevronDown, X } from 'lucide-react';
import Gauge from './Gauge';

function ClicksCard() {
  return (
    <div className="bg-white rounded-2xl p-5 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-semibold" style={{ color: '#ef4d23' }}>
          Clicks
        </span>
        <span className="text-[13px] text-neutral-500">This Month</span>
      </div>

      {/* Big number + trend */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-[28px] font-semibold text-neutral-900 leading-none">
          6,896
        </span>
        <span className="inline-flex items-center gap-1 bg-red-50 text-red-600 rounded-full px-2 py-0.5 text-[11px] font-medium">
          <TrendingDown className="w-3 h-3" />
          -3,382 (33%)
        </span>
      </div>
      <p className="text-[11px] text-neutral-400">Compared to yesterday</p>

      {/* Gauge */}
      <Gauge value={92} color="#ef4d23" showLabels min="389K" max="425K" />

      {/* Caption */}
      <p className="text-[11px] text-neutral-500 text-center -mt-2">
        Month Target achieved
      </p>

      {/* Toggle pill */}
      <div className="bg-neutral-100 rounded-full p-1 flex mt-1">
        <button className="flex-1 text-[11px] font-medium bg-white rounded-full shadow-sm py-1 px-2 text-neutral-800">
          Impressions
        </button>
        <button className="flex-1 text-[11px] font-medium text-neutral-500 py-1 px-2">
          Clicks
        </button>
      </div>
    </div>
  );
}

function FormCard() {
  return (
    <div className="bg-white rounded-2xl p-5 flex flex-col gap-3">
      {/* Dropdown 1 */}
      <div className="flex flex-col gap-1">
        <label className="text-[12px] text-neutral-700 font-medium">
          Show figures for
        </label>
        <button className="flex items-center justify-between border border-neutral-200 rounded-lg px-3 py-2 text-[13px] text-neutral-800 hover:bg-neutral-50 transition-colors">
          <span>This month</span>
          <ChevronDown className="w-4 h-4 text-neutral-400" />
        </button>
      </div>

      {/* Dropdown 2 */}
      <div className="flex flex-col gap-1">
        <label className="text-[12px] text-neutral-700 font-medium">
          Compare period by
        </label>
        <button className="flex items-center justify-between border border-neutral-200 rounded-lg px-3 py-2 text-[13px] text-neutral-800 hover:bg-neutral-50 transition-colors">
          <span>Month-to-date (MTD)</span>
          <ChevronDown className="w-4 h-4 text-neutral-400" />
        </button>
      </div>

      {/* Input 1 */}
      <div className="flex flex-col gap-1">
        <label className="text-[12px] text-neutral-700 font-medium">
          Ste targets (This month)
        </label>
        <div className="flex items-center border border-neutral-200 rounded-lg px-3 py-2 gap-2">
          <span className="text-[13px] text-neutral-400">#</span>
          <input
            type="number"
            defaultValue={10}
            className="flex-1 text-[13px] text-neutral-800 outline-none bg-transparent"
          />
        </div>
      </div>

      {/* Input 2 */}
      <div className="flex flex-col gap-1">
        <label className="text-[12px] text-neutral-700 font-medium">
          Ste targets (This year)
        </label>
        <div className="flex items-center border border-neutral-200 rounded-lg px-3 py-2 gap-2">
          <span className="text-[13px] text-neutral-400">#</span>
          <input
            type="number"
            defaultValue={100}
            className="flex-1 text-[13px] text-neutral-800 outline-none bg-transparent"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center gap-3 mt-1">
        <button
          className="rounded-lg px-5 py-2 text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: '#ef4d23' }}
        >
          Save
        </button>
        <button className="text-[13px] text-neutral-500 underline hover:text-neutral-700 transition-colors">
          Cancel
        </button>
        <button className="ml-auto text-neutral-400 hover:text-neutral-600 transition-colors">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function VideoStartsCard() {
  return (
    <div className="bg-white rounded-2xl p-5 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-semibold" style={{ color: '#ef4d23' }}>
          Video Starts
        </span>
        <span className="text-[13px] text-neutral-500">today</span>
      </div>

      {/* Big number + trend */}
      <div className="flex items-center gap-2">
        <span className="text-[28px] font-semibold text-neutral-900 leading-none">
          0
        </span>
        <span className="inline-flex items-center gap-1 bg-neutral-100 text-neutral-500 rounded-full px-2 py-0.5 text-[11px] font-medium">
          <TrendingUp className="w-3 h-3" />0
        </span>
      </div>
      <p className="text-[11px] text-neutral-400">Compared to yesterday</p>

      {/* Gauge */}
      <Gauge value={68} color="#9ca3af" showLabels={false} />

      {/* Toggle pill */}
      <div className="bg-neutral-100 rounded-full p-1 flex mt-1">
        <button className="flex-1 text-[11px] font-medium bg-white rounded-full shadow-sm py-1 px-2 text-neutral-800">
          Video Clicks
        </button>
        <button className="flex-1 text-[11px] font-medium text-neutral-500 py-1 px-2">
          Video Starts
        </button>
      </div>
    </div>
  );
}

export default function DashboardPreview() {
  return (
    <div className="px-3 sm:px-4 w-full">
      <div className="bg-[#f5f2ee] rounded-3xl p-4 sm:p-6 w-full max-w-[880px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {/* Card 1 */}
          <ClicksCard />
          {/* Card 2 */}
          <FormCard />
          {/* Card 3: spans full width on tablet (sm col 1-2), natural on desktop */}
          <div className="sm:col-span-2 lg:col-span-1">
            <VideoStartsCard />
          </div>
        </div>
      </div>
    </div>
  );
}