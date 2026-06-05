'use client';
import React from 'react';
import { BarChart2, Globe, Zap, Users, FileText, Bell } from 'lucide-react';

const features = [
  {
    icon: <BarChart2 className="w-6 h-6" />,
    tag: 'Analytics',
    title: 'Real-time campaign intelligence',
    desc: 'Track impressions, clicks, and earned media value across every channel — updated every 60 seconds.',
    span: 'lg:col-span-2',
    bg: '#0b0f1a',
    textColor: 'text-white',
    tagColor: 'bg-white/10 text-white/70',
    descColor: 'text-white/60',
  },
  {
    icon: <Globe className="w-6 h-6" />,
    tag: 'Distribution',
    title: 'One-click press release syndication',
    desc: 'Push stories to 4,200+ outlets simultaneously.',
    span: 'lg:col-span-1',
    bg: '#ef4d23',
    textColor: 'text-white',
    tagColor: 'bg-white/20 text-white/80',
    descColor: 'text-white/70',
  },
  {
    icon: <FileText className="w-6 h-6" />,
    tag: 'Content',
    title: 'AI-assisted press kit builder',
    desc: 'Generate on-brand press kits, bios, and boilerplates in minutes — not days.',
    span: 'lg:col-span-1',
    bg: '#f5f2ee',
    textColor: 'text-neutral-900',
    tagColor: 'bg-neutral-200 text-neutral-600',
    descColor: 'text-neutral-500',
  },
  {
    icon: <Users className="w-6 h-6" />,
    tag: 'CRM',
    title: 'Journalist & influencer relationship hub',
    desc: 'Manage contacts, track outreach history, and surface warm leads automatically.',
    span: 'lg:col-span-1',
    bg: '#ffffff',
    textColor: 'text-neutral-900',
    tagColor: 'bg-neutral-100 text-neutral-500',
    descColor: 'text-neutral-500',
  },
  {
    icon: <Zap className="w-6 h-6" />,
    tag: 'Automation',
    title: 'Smart follow-up sequences',
    desc: 'Set it once. Convix handles the timing, personalisation, and delivery.',
    span: 'lg:col-span-1',
    bg: '#ffffff',
    textColor: 'text-neutral-900',
    tagColor: 'bg-neutral-100 text-neutral-500',
    descColor: 'text-neutral-500',
  },
  {
    icon: <Bell className="w-6 h-6" />,
    tag: 'Alerts',
    title: 'Brand mention monitoring, 24/7',
    desc: 'Never miss a mention. Get instant alerts across news, social, and podcasts.',
    span: 'lg:col-span-1',
    bg: '#0b0f1a',
    textColor: 'text-white',
    tagColor: 'bg-white/10 text-white/70',
    descColor: 'text-white/60',
  },
];

export default function FeaturesSection() {
  return (
    <section className="w-full px-3 sm:px-4 py-16 sm:py-24" style={{ backgroundColor: '#ededed' }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 sm:mb-14">
          <div>
            <span
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-medium mb-4"
              style={{ backgroundColor: '#ef4d23', color: '#fff' }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
              Platform Features
            </span>
            <h2
              className="text-neutral-900 max-w-sm"
              style={{
                fontSize: 'clamp(28px, 5vw, 44px)',
                fontWeight: 500,
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
              }}
            >
              Everything a modern PR agency{' '}
              <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontWeight: 400 }}>
                needs
              </span>
            </h2>
          </div>
          <p className="text-neutral-500 text-[14px] sm:text-[15px] max-w-xs leading-relaxed">
            Built for agencies that move fast and need their tools to keep up.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {features?.map((f, i) => (
            <div
              key={i}
              className={`${f?.span} rounded-2xl p-6 sm:p-7 flex flex-col gap-4`}
              style={{ backgroundColor: f?.bg, border: f?.bg === '#ffffff' ? '1px solid #e5e5e5' : 'none' }}
            >
              <div className="flex items-start justify-between">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium ${f?.tagColor}`}
                >
                  {f?.tag}
                </span>
                <span className={f?.textColor} style={{ opacity: 0.6 }}>
                  {f?.icon}
                </span>
              </div>
              <div>
                <h3
                  className={`${f?.textColor} font-medium leading-snug mb-2`}
                  style={{ fontSize: 'clamp(15px, 2vw, 18px)', letterSpacing: '-0.01em' }}
                >
                  {f?.title}
                </h3>
                <p className={`${f?.descColor} text-[13px] sm:text-[14px] leading-relaxed`}>{f?.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
