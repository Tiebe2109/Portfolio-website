import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio';
import { ProjectVisualFallback } from './ProjectVisualFallback';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Systems' },
  { id: 'ai-edtech', label: 'AI & EdTech' },
  { id: 'commerce-logistics', label: 'Commerce & Logistics' },
  { id: 'operations', label: 'Operations' },
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header + Interactive Segmented Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-600 mb-2">
              Selected Engineering Work
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-zinc-950">
              Production systems built for education, commerce, and service operations.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-100 border border-zinc-200/80 rounded-lg self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isActive
                      ? 'bg-white text-zinc-950 shadow-sm'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const isFeatured = project.featured && activeFilter === 'all';
            const showGeneratedImage = project.image && !failedImages[project.id];

            return (
              <article
                key={project.id}
                className={`group bg-white border border-zinc-200 rounded-2xl overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-zinc-300 ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="text-left flex flex-col h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600"
                >
                  {/* Visual Media Container */}
                  <div
                    className={`w-full overflow-hidden border-b border-zinc-100 bg-zinc-100 ${
                      isFeatured ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    {showGeneratedImage ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(project.id)}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <ProjectVisualFallback
                        title={project.title}
                        schematicType={project.schematicType}
                      />
                    )}
                  </div>

                  {/* Content Body */}
                  <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                    <div>
                      {/* Clean Unboxed Metadata */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 mb-2">
                        <span className="font-medium text-blue-600">{project.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.role}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>

                      <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-zinc-950 group-hover:text-blue-600 transition-colors duration-150 mb-2.5">
                        {project.title}
                      </h3>

                      <p className="text-sm text-zinc-600 leading-relaxed line-clamp-3">
                        {project.summary}
                      </p>
                    </div>

                    {/* Footer Metadata & Action */}
                    <div className="pt-4 border-t border-zinc-100 flex items-center justify-between gap-4">
                      <p className="text-xs font-mono text-zinc-500 truncate">
                        {project.stack.slice(0, 4).join(' · ')}
                      </p>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-950 group-hover:text-blue-600 transition-colors whitespace-nowrap shrink-0">
                        <span>Inspect System</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
