'use client';
import React from 'react';

const metrics = [
  { value: '4,200+', label: 'Media outlets reached', sub: 'across 60 countries' },
  { value: '98%', label: 'Client retention rate', sub: 'year over year' },
  { value: '3.2×', label: 'Average earned media ROI', sub: 'vs. traditional outreach' },
  { value: '<60s', label: 'Campaign go-live time', sub: 'from draft to distribution' },
];

const logos = ['TechCrunch', 'Forbes', 'Wired', 'Bloomberg', 'Reuters', 'The Verge'];

const testimonials = [
  {
    quote: 'We cut our press release turnaround from 3 days to 4 hours. Convix is the first tool that actually fits how a modern PR team operates.',
    name: 'Mara Okonkwo',
    role: 'Head of Communications, Luma Health',
    initials: 'MO',
    color: '#ef4d23',
  },
  {
    quote: "The media monitoring alone is worth it. We caught a brand crisis before it escalated — something we\'d have missed with our old setup.",
    name: 'James Whitfield',
    role: 'PR Director, Apex Ventures',
    initials: 'JW',
    color: '#0b0f1a',
  },
];

export default function SocialProofSection() {
  return (
    <section className="w-full px-3 sm:px-4 py-16 sm:py-24" style={{ backgroundColor: '#0b0f1a' }}>
      <div className="max-w-5xl mx-auto">
        {/* Metrics row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden mb-16 sm:mb-20"
          style={{ backgroundColor: '#ffffff10' }}>
          {metrics?.map((m, i) => (
            <div key={i} className="flex flex-col gap-1 px-6 py-8 sm:py-10" style={{ backgroundColor: '#0b0f1a' }}>
              <span
                className="font-semibold leading-none"
                style={{
                  fontSize: 'clamp(28px, 5vw, 44px)',
                  color: '#ef4d23',
                  letterSpacing: '-0.03em',
                }}
              >
                {m?.value}
              </span>
              <span className="text-white text-[13px] sm:text-[14px] font-medium mt-1">{m?.label}</span>
              <span className="text-white/40 text-[12px]">{m?.sub}</span>
            </div>
          ))}
        </div>

        {/* Trusted by */}
        <div className="mb-16 sm:mb-20">
          <p className="text-white/30 text-[12px] uppercase tracking-widest mb-6 text-center">
            Trusted by teams at
          </p>
          <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
            {logos?.map((l, i) => (
              <span key={i} className="text-white/25 font-semibold text-[14px] sm:text-[16px] tracking-tight">
                {l}
              </span>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {testimonials?.map((t, i) => (
            <div
              key={i}
              className="rounded-2xl p-6 sm:p-8 flex flex-col gap-6"
              style={{ backgroundColor: '#ffffff08', border: '1px solid #ffffff10' }}
            >
              <p className="text-white/80 text-[14px] sm:text-[15px] leading-relaxed">
                &ldquo;{t?.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 mt-auto">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white text-[12px] font-semibold flex-shrink-0"
                  style={{ backgroundColor: t?.color }}
                >
                  {t?.initials}
                </div>
                <div>
                  <p className="text-white text-[13px] font-medium">{t?.name}</p>
                  <p className="text-white/40 text-[12px]">{t?.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
