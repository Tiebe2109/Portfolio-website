import { GraduationCap } from 'lucide-react';
import { useState } from 'react';
import { EXPERIENCE, PROFILE } from '../data/portfolio';

type ExpFilter = 'all' | 'education-work' | 'systems';

export function ExperienceSection() {
  const [filter, setFilter] = useState<ExpFilter>('all');

  const items =
    filter === 'all'
      ? EXPERIENCE
      : EXPERIENCE.filter((item) => item.type === filter);

  return (
    <section id="experience" className="py-16 md:py-24 bg-white border-y border-zinc-200">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Top Row: Heading + Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-600 mb-2">
              Career &amp; Academic Background
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-zinc-950">
              Bridging enterprise infrastructure and four years of IT instruction.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter experience history"
            className="inline-flex items-center gap-1 p-1 bg-zinc-100 border border-zinc-200/80 rounded-lg self-start md:self-auto"
          >
            {(
              [
                { id: 'all', label: 'All Roles' },
                { id: 'education-work', label: 'Teaching & ICT' },
                { id: 'systems', label: 'Systems Admin' },
              ] as { id: ExpFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  filter === tab.id
                    ? 'bg-white text-zinc-950 shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Experience List separated by clean hairline dividers */}
        <div className="divide-y divide-zinc-200 border-t border-b border-zinc-200">
          {items.map((item) => (
            <div
              key={item.id}
              className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8"
            >
              <div className="lg:col-span-4 space-y-1">
                <p className="text-xs font-medium text-blue-600 tabular-nums">
                  {item.period}
                </p>
                <h3 className="font-display text-xl font-bold text-zinc-950">
                  {item.role}
                </h3>
                <p className="text-sm font-medium text-zinc-700">
                  {item.organization}
                </p>
                <p className="text-xs text-zinc-500">{item.location}</p>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
                  {item.summary}
                </p>
                <ul className="space-y-2">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="text-sm text-zinc-700 flex items-start gap-2.5"
                    >
                      <span className="text-blue-600 font-bold leading-5" aria-hidden="true">
                        —
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Dedicated University Education Block */}
        <div
          id="education"
          className="mt-12 p-6 md:p-8 rounded-2xl border border-zinc-200 bg-[#FAFAFB] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        >
          <div className="lg:col-span-8 space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium text-blue-600">
              <GraduationCap className="w-4 h-4" />
              <span>Academic Credential</span>
            </div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
              {PROFILE.degree}
            </h3>
            <p className="text-sm md:text-base font-medium text-zinc-800">
              {PROFILE.university}
            </p>
            <p className="text-sm text-zinc-600 leading-relaxed max-w-2xl">
              Formal undergraduate training in software engineering, database systems, computer networks, algorithms, and information systems architecture at the University of Gondar.
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right space-y-1 border-t lg:border-t-0 lg:border-l border-zinc-200 pt-4 lg:pt-0 lg:pl-8">
            <p className="text-xs text-zinc-500">Core Focus Areas</p>
            <p className="text-sm font-medium text-zinc-900">
              Software Engineering · Relational Databases
            </p>
            <p className="text-sm font-medium text-zinc-900">
              Network Administration · Web Systems
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
