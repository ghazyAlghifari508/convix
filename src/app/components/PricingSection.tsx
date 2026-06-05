'use client';
import React, { useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: { monthly: 49, annual: 39 },
    desc: 'For solo consultants and small boutique agencies.',
    features: [
      'Up to 5 active campaigns',
      '500 media contacts',
      'Press release distribution (50/mo)',
      'Basic analytics dashboard',
      'Email support',
    ],
    cta: 'Start free trial',
    highlight: false,
  },
  {
    name: 'Agency',
    price: { monthly: 149, annual: 119 },
    desc: 'The full stack for growing PR teams.',
    features: [
      'Unlimited campaigns',
      '10,000 media contacts',
      'Distribution to 4,200+ outlets',
      'Real-time analytics & alerts',
      'AI press kit builder',
      'CRM + outreach sequences',
      'Priority support',
    ],
    cta: 'Start free trial',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: { monthly: null, annual: null },
    desc: 'Custom contracts for large agencies and in-house teams.',
    features: [
      'Everything in Agency',
      'Dedicated account manager',
      'Custom integrations & API',
      'SSO & advanced permissions',
      'SLA-backed uptime',
    ],
    cta: 'Talk to sales',
    highlight: false,
  },
];

export default function PricingSection() {
  const [annual, setAnnual] = useState(true);

  return (
    <section className="w-full px-3 sm:px-4 py-16 sm:py-24" style={{ backgroundColor: '#ededed' }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-14">
          <span
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-medium mb-4"
            style={{ backgroundColor: '#ef4d23', color: '#fff' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
            Pricing
          </span>
          <h2
            className="text-neutral-900 max-w-lg"
            style={{
              fontSize: 'clamp(28px, 5vw, 44px)',
              fontWeight: 500,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
            }}
          >
            Straightforward pricing,{' '}
            <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontWeight: 400 }}>
              no surprises
            </span>
          </h2>

          {/* Toggle */}
          <div className="mt-6 flex items-center gap-3">
            <span className={`text-[13px] ${!annual ? 'text-neutral-900 font-medium' : 'text-neutral-400'}`}>Monthly</span>
            <button
              onClick={() => setAnnual(!annual)}
              className="relative w-11 h-6 rounded-full transition-colors"
              style={{ backgroundColor: annual ? '#ef4d23' : '#d4d4d4' }}
              aria-label="Toggle billing period"
            >
              <span
                className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform"
                style={{ transform: annual ? 'translateX(20px)' : 'translateX(0)' }}
              />
            </button>
            <span className={`text-[13px] ${annual ? 'text-neutral-900 font-medium' : 'text-neutral-400'}`}>
              Annual
              <span className="ml-1.5 text-[11px] font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: '#ef4d23', color: '#fff' }}>
                Save 20%
              </span>
            </span>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 items-start">
          {plans?.map((plan, i) => (
            <div
              key={i}
              className="rounded-2xl p-6 sm:p-7 flex flex-col gap-5"
              style={{
                backgroundColor: plan?.highlight ? '#0b0f1a' : '#ffffff',
                border: plan?.highlight ? 'none' : '1px solid #e5e5e5',
                position: 'relative',
              }}
            >
              {plan?.highlight && (
                <span
                  className="absolute -top-3 left-1/2 -translate-x-1/2 text-[11px] font-semibold px-3 py-1 rounded-full"
                  style={{ backgroundColor: '#ef4d23', color: '#fff' }}
                >
                  Most popular
                </span>
              )}

              <div>
                <p className={`text-[13px] font-medium mb-1 ${plan?.highlight ? 'text-white/50' : 'text-neutral-400'}`}>
                  {plan?.name}
                </p>
                <div className="flex items-end gap-1">
                  {plan?.price?.monthly !== null ? (
                    <>
                      <span
                        className="font-semibold leading-none"
                        style={{
                          fontSize: 'clamp(32px, 5vw, 42px)',
                          color: plan?.highlight ? '#ffffff' : '#0b0f1a',
                          letterSpacing: '-0.03em',
                        }}
                      >
                        ${annual ? plan?.price?.annual : plan?.price?.monthly}
                      </span>
                      <span className={`text-[13px] mb-1 ${plan?.highlight ? 'text-white/40' : 'text-neutral-400'}`}>/mo</span>
                    </>
                  ) : (
                    <span
                      className="font-semibold leading-none"
                      style={{
                        fontSize: 'clamp(24px, 4vw, 32px)',
                        color: plan?.highlight ? '#ffffff' : '#0b0f1a',
                        letterSpacing: '-0.02em',
                      }}
                    >
                      Custom
                    </span>
                  )}
                </div>
                <p className={`text-[13px] mt-2 leading-relaxed ${plan?.highlight ? 'text-white/50' : 'text-neutral-500'}`}>
                  {plan?.desc}
                </p>
              </div>

              <ul className="flex flex-col gap-2.5">
                {plan?.features?.map((f, j) => (
                  <li key={j} className="flex items-start gap-2.5">
                    <span
                      className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ backgroundColor: plan?.highlight ? '#ef4d23' : '#f5f2ee' }}
                    >
                      <Check className={`w-2.5 h-2.5 ${plan?.highlight ? 'text-white' : 'text-neutral-600'}`} strokeWidth={3} />
                    </span>
                    <span className={`text-[13px] leading-snug ${plan?.highlight ? 'text-white/70' : 'text-neutral-600'}`}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className="mt-auto inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: plan?.highlight ? '#ef4d23' : '#0b0f1a',
                  color: '#ffffff',
                }}
              >
                {plan?.cta}
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
