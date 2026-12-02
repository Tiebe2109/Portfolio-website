import { ArrowUpRight, Mail } from 'lucide-react';
import { useState } from 'react';
import { HERO_IMAGE, HERO_METRICS, PROFILE } from '../data/portfolio';

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="pt-10 pb-12 md:pt-14 md:pb-16">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* 2-Column Split Hero with items-stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-blue-600 mb-4">
                {PROFILE.kicker}
              </p>
              <h1
                className="font-display font-bold tracking-tight text-zinc-950 leading-[1.06] mb-6"
                style={{ fontSize: 'clamp(2.25rem, 4.1vw, 3.65rem)' }}
              >
                {PROFILE.headline}
              </h1>
              <p className="text-base md:text-lg text-zinc-600 leading-relaxed max-w-[60ch] mb-8">
                {PROFILE.lead}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <span>Explore Selected Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-zinc-800 bg-white border border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <Mail className="w-4 h-4 text-zinc-500" />
                <span>{PROFILE.email}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Matching Height Visual Container */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[340px] lg:min-h-[440px] rounded-2xl overflow-hidden border border-zinc-200 bg-white">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Tibebu Teshome — IT Educator and Systems Developer"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full lg:h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-zinc-100 to-zinc-200 text-center">
                  <span className="font-display text-2xl font-bold text-zinc-900">
                    {PROFILE.name}
                  </span>
                  <span className="text-sm text-zinc-600 mt-1">
                    {PROFILE.degree} · {PROFILE.university}
                  </span>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 via-black/35 to-transparent">
                <p className="text-xs font-medium text-zinc-200">
                  {PROFILE.degree} · University of Gondar
                </p>
                <p className="text-sm font-semibold text-white mt-0.5">
                  Systems Administration · Web Development · IT Education
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Metric Strip Below Hero Split */}
        <div className="mt-10 pt-8 border-t border-zinc-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="font-display text-2xl md:text-3xl font-bold tracking-tight text-zinc-950 tabular-nums">
                {metric.value}
              </div>
              <div className="text-xs md:text-sm text-zinc-500">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div className="mt-12 border-y border-zinc-200 bg-white overflow-hidden py-3">
        <div className="animate-marquee text-xs font-mono text-zinc-500 tracking-wide">
          <span className="px-6">AI Student Information Systems</span>
          <span aria-hidden="true">·</span>
          <span className="px-6">Food Delivery &amp; Dispatch</span>
          <span aria-hidden="true">·</span>
          <span className="px-6">Ethio Market E-Commerce</span>
          <span aria-hidden="true">·</span>
          <span className="px-6">Queue Management Systems</span>
          <span aria-hidden="true">·</span>
          <span className="px-6">Web Design &amp; IT Instruction</span>
          <span aria-hidden="true">·</span>
          <span className="px-6">Enterprise Network Administration</span>
          <span aria-hidden="true">·</span>
          <span className="px-6">AI Student Information Systems</span>
          <span aria-hidden="true">·</span>
          <span className="px-6">Food Delivery &amp; Dispatch</span>
          <span aria-hidden="true">·</span>
          <span className="px-6">Ethio Market E-Commerce</span>
          <span aria-hidden="true">·</span>
          <span className="px-6">Queue Management Systems</span>
          <span aria-hidden="true">·</span>
          <span className="px-6">Web Design &amp; IT Instruction</span>
          <span aria-hidden="true">·</span>
          <span className="px-6">Enterprise Network Administration</span>
        </div>
      </div>
    </section>
  );
}
