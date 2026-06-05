'use client';
import React from 'react';
import { ChevronRight } from 'lucide-react';

const footerLinks = {
  Product: ['Features', 'Pricing', 'Changelog', 'Roadmap'],
  Company: ['About', 'Blog', 'Careers', 'Press'],
  Resources: ['Documentation', 'API Reference', 'Status', 'Support'],
};

const socialIcons = [
  {
    label: 'Twitter / X',
    path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
  {
    label: 'LinkedIn',
    path: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z',
  },
  {
    label: 'Instagram',
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z',
  },
];

export default function CtaFooterSection() {
  return (
    <>
      {/* CTA Section */}
      <section className="w-full px-3 sm:px-4 pb-0" style={{ backgroundColor: '#ededed' }}>
        <div
          className="max-w-5xl mx-auto rounded-2xl sm:rounded-3xl overflow-hidden relative"
          style={{ backgroundColor: '#ef4d23' }}
        >
          {/* Decorative circles */}
          <div
            className="absolute -top-20 -right-20 w-72 h-72 rounded-full pointer-events-none"
            style={{ backgroundColor: '#ffffff', opacity: 0.06 }}
          />
          <div
            className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full pointer-events-none"
            style={{ backgroundColor: '#ffffff', opacity: 0.06 }}
          />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8 px-8 sm:px-12 py-12 sm:py-16">
            <div className="max-w-md">
              <p className="text-white/70 text-[13px] font-medium uppercase tracking-widest mb-3">
                Get started today
              </p>
              <h2
                className="text-white"
                style={{
                  fontSize: 'clamp(26px, 4.5vw, 40px)',
                  fontWeight: 500,
                  lineHeight: 1.1,
                  letterSpacing: '-0.02em',
                }}
              >
                Your next big story{' '}
                <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontWeight: 400 }}>
                  starts here
                </span>
              </h2>
              <p className="text-white/70 text-[14px] mt-3 leading-relaxed">
                Join 800+ PR agencies already using Convix to run faster, smarter campaigns.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:items-end flex-shrink-0">
              <button
                className="inline-flex items-center gap-3 rounded-full pl-6 pr-2 py-2.5 text-[14px] font-medium transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#0b0f1a', color: '#ffffff' }}
              >
                Start free — no card needed
                <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                  <ChevronRight className="w-4 h-4 text-white" />
                </span>
              </button>
              <p className="text-white/50 text-[12px]">14-day trial · Cancel anytime</p>
            </div>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="w-full px-3 sm:px-4 pt-12 pb-6" style={{ backgroundColor: '#ededed' }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pb-10 border-b border-neutral-300">
            {/* Brand */}
            <div className="col-span-2 sm:col-span-1 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
                  {[0, 1, 2, 3, 4, 5, 6, 7]?.map((i) => {
                    const angle = (i * Math.PI * 2) / 8;
                    const cx = 16 + 10 * Math.cos(angle);
                    const cy = 16 + 10 * Math.sin(angle);
                    return <circle key={i} cx={cx} cy={cy} r={3.5} fill="#ef4d23" />;
                  })}
                  <circle cx={16} cy={16} r={3.5} fill="#ef4d23" />
                </svg>
                <span className="font-semibold text-neutral-900 text-[14px]">Convix</span>
              </div>
              <p className="text-neutral-500 text-[13px] leading-relaxed max-w-[180px]">
                The all-in-one platform for modern PR agencies.
              </p>
              <div className="flex items-center gap-3 mt-1">
                {socialIcons?.map(({ label, path }, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:bg-neutral-200"
                    style={{ backgroundColor: '#e5e5e5' }}
                    aria-label={label}
                  >
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor" style={{ color: '#525252' }}>
                      <path d={path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            {Object.entries(footerLinks)?.map(([group, links]) => (
              <div key={group} className="flex flex-col gap-3">
                <p className="text-neutral-900 text-[13px] font-semibold">{group}</p>
                {links?.map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="text-neutral-500 text-[13px] hover:text-neutral-800 transition-colors"
                  >
                    {link}
                  </a>
                ))}
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-6">
            <p className="text-neutral-400 text-[12px]">© 2026 Convix Software. All rights reserved.</p>
            <div className="flex items-center gap-4">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy']?.map((l) => (
                <a key={l} href="#" className="text-neutral-400 text-[12px] hover:text-neutral-600 transition-colors">
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
