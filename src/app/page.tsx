import React from 'react';
import Navbar from './components/Navbar';
import DashboardPreview from './components/DashboardPreview';
import FeaturesSection from './components/FeaturesSection';
import SocialProofSection from './components/SocialProofSection';
import PricingSection from './components/PricingSection';
import CtaFooterSection from './components/CtaFooterSection';
import { ChevronRight } from 'lucide-react';

export default function Home() {
  return (
    <div
      className="min-h-screen w-full p-3 sm:p-4"
      style={{ backgroundColor: '#ededed', fontFamily: 'Inter, sans-serif' }}
    >
      {/* Hero container — clips everything inside */}
      <div
        className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl"
        style={{
          height: 'calc(100vh - 24px)',
          backgroundColor: '#d9d9d9',
        }}
      >
        {/* Background video */}
        <video
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260424_064411_9e9d7f84-9277-41f4-ab10-59172d89e6be.mp4"
          poster="https://images.unsplash.com/photo-1557683316-973673baf926?w=1600&q=60"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disableRemotePlayback
          // @ts-ignore
          webkit-playsinline="true"
          x5-playsinline="true"
          aria-hidden="true"
        />

        {/* White overlay above video */}
        <div className="absolute inset-0 bg-white/10 pointer-events-none" />

        {/* Foreground content */}
        <div className="relative z-10 flex flex-col h-full">
          {/* Navbar */}
          <Navbar />

          {/* Hero content */}
          <div className="flex flex-col items-center px-4 pt-10 sm:pt-16 pb-8 sm:pb-12 text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-1.5 shadow-sm">
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: '#ef4d23' }}
                aria-hidden="true"
              />
              <span className="text-[13px] font-medium text-neutral-800">
                Convix Software
              </span>
            </div>

            {/* Headline */}
            <h1
              className="mt-5 sm:mt-6 max-w-4xl text-neutral-900"
              style={{
                fontSize: 'clamp(36px, 8vw, 72px)',
                lineHeight: 1.05,
                fontWeight: 500,
                letterSpacing: '-0.02em',
              }}
            >
              Shaping{' '}
              <span
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontStyle: 'italic',
                  fontWeight: 400,
                }}
              >
                Agencies
              </span>
              <br />
              of tomorrow
            </h1>

            {/* Subtitle */}
            <p
              className="mt-4 sm:mt-6 text-neutral-700 px-2"
              style={{ fontSize: 'clamp(13px, 3.5vw, 16px)' }}
            >
              The All-In-One Software Powering the Future of PR Agencies
            </p>

            {/* CTA */}
            <button
              className="mt-6 sm:mt-8 inline-flex items-center gap-3 text-white rounded-full pl-6 sm:pl-7 pr-2 py-2 sm:py-2.5 text-[14px] font-medium transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#0b0f1a' }}
            >
              Get Started
              <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                <ChevronRight className="w-4 h-4 text-white" />
              </span>
            </button>
          </div>

          {/* Dashboard preview — bleeds off bottom edge */}
          <div className="flex-1 flex items-end pb-0">
            <div className="w-full">
              <DashboardPreview />
            </div>
          </div>
        </div>
      </div>

      {/* ── Section 1: Features ── */}
      <FeaturesSection />

      {/* ── Section 2: Social Proof & Metrics ── */}
      <SocialProofSection />

      {/* ── Section 3: Pricing ── */}
      <PricingSection />

      {/* ── Section 4: CTA + Footer ── */}
      <CtaFooterSection />
    </div>
  );
}