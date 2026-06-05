'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronRight, ShoppingCart, Menu, X } from 'lucide-react';


export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex justify-center pt-4 sm:pt-6 px-3 sm:px-4">
      <div className="bg-white rounded-full shadow-sm border border-neutral-200 pl-2 pr-2 py-2 w-full max-w-[760px] relative">
        <div className="flex items-center gap-3">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 pl-1">
            {/* 8-petal flower SVG logo */}
            <svg
              viewBox="0 0 32 32"
              className="w-7 h-7 sm:w-8 sm:h-8"
              aria-label="Convix logo"
              role="img"
            >
              {/* 8 petal circles at radius 10 around center (16,16) */}
              {[0, 1, 2, 3, 4, 5, 6, 7]?.map((i) => {
                const angle = (i / 8) * 2 * Math.PI;
                const cx = 16 + 10 * Math.cos(angle);
                const cy = 16 + 10 * Math.sin(angle);
                return (
                  <circle key={i} cx={cx} cy={cy} r={3.5} fill="#ef4d23" />
                );
              })}
              {/* Center circle */}
              <circle cx={16} cy={16} r={3.5} fill="#ef4d23" />
            </svg>
            <span className="text-sm font-semibold text-neutral-900 hidden sm:block">
              Convix
            </span>
          </div>

          {/* Desktop nav links */}
          <nav className="hidden md:flex items-center gap-6 ml-4">
            <a
              href="#"
              className="flex items-center gap-1.5 text-[14px] font-medium text-neutral-800 hover:text-neutral-600 transition-colors"
            >
              <span
                className="w-[5px] h-[5px] rounded-full bg-neutral-900 inline-block"
                aria-hidden="true"
              />
              Home
            </a>
            <a
              href="#"
              className="text-[14px] font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              Features
            </a>
            <a
              href="#"
              className="text-[14px] font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              About
            </a>
            <button
              className="flex items-center gap-1 text-[14px] font-medium hover:text-neutral-900 transition-colors"
              style={{ color: '#ef4d23' }}
            >
              Pages
              <ChevronDown
                className="w-[14px] h-[14px]"
                strokeWidth={3.5}
                style={{ color: '#ef4d23' }}
              />
            </button>
          </nav>

          {/* Right cluster */}
          <div className="ml-auto flex items-center gap-2">
            {/* Cart icon desktop only */}
            <button className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full hover:bg-neutral-100 transition-colors text-neutral-600">
              <ShoppingCart className="w-4 h-4" />
            </button>

            {/* CTA button */}
            <button
              className="flex items-center gap-2 rounded-full pl-5 sm:pl-6 pr-1.5 py-1.5 text-white text-[13px] sm:text-[14px] font-medium transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#ef4d23' }}
            >
              <span className="hidden sm:inline">Get early access</span>
              <span className="sm:hidden">Early access</span>
              <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                <ChevronRight className="w-3.5 h-3.5 text-white" />
              </span>
            </button>

            {/* Hamburger mobile */}
            <button
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-full hover:bg-neutral-100 transition-colors text-neutral-700 ml-1"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="absolute top-full left-2 right-2 mt-2 bg-white rounded-2xl shadow-lg border border-neutral-200 p-3 z-20">
            <nav className="flex flex-col gap-1">
              <a
                href="#"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[14px] font-medium text-neutral-800 hover:bg-neutral-50 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                <span className="w-[5px] h-[5px] rounded-full bg-neutral-900 inline-block" />
                Home
              </a>
              <a
                href="#"
                className="px-4 py-2.5 rounded-xl text-[14px] font-medium text-neutral-600 hover:bg-neutral-50 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                Features
              </a>
              <a
                href="#"
                className="px-4 py-2.5 rounded-xl text-[14px] font-medium text-neutral-600 hover:bg-neutral-50 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                About
              </a>
              <button
                className="flex items-center gap-1 px-4 py-2.5 rounded-xl text-[14px] font-medium hover:bg-neutral-50 transition-colors text-left w-full"
                style={{ color: '#ef4d23' }}
                onClick={() => setMenuOpen(false)}
              >
                Pages
                <ChevronDown className="w-3.5 h-3.5" style={{ color: '#ef4d23' }} />
              </button>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
}