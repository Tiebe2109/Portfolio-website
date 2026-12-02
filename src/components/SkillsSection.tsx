import { SKILL_DOMAINS } from '../data/portfolio';

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-blue-600 mb-2">
            Technical Capabilities
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-zinc-950">
            Full-stack software engineering backed by infrastructure and classroom discipline.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILL_DOMAINS.map((domain) => (
            <div
              key={domain.index}
              className="p-6 rounded-2xl border border-zinc-200 bg-white flex flex-col justify-between space-y-6"
            >
              <div className="space-y-2.5">
                <p className="text-xs font-mono font-medium text-blue-600 tabular-nums">
                  {domain.index}.
                </p>
                <h3 className="font-display text-lg font-bold text-zinc-950">
                  {domain.title}
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  {domain.summary}
                </p>
              </div>

              <ul className="pt-4 border-t border-zinc-100 space-y-2">
                {domain.capabilities.map((cap) => (
                  <li key={cap} className="text-xs text-zinc-700 leading-relaxed">
                    {cap}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
