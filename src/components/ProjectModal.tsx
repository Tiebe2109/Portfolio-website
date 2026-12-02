import { CheckCircle2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectVisualFallback } from './ProjectVisualFallback';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

type ModalTab = 'overview' | 'architecture' | 'modules';

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setActiveTab('overview');
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const showGeneratedImage = project.image && !imgError;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-zinc-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-zinc-200">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
            <span className="font-medium text-blue-600">{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{project.role}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project case study"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Media Preview */}
        <div className="aspect-[16/9] w-full bg-zinc-100 border-b border-zinc-200 overflow-hidden">
          {showGeneratedImage ? (
            <img
              src={project.image}
              alt={project.title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <ProjectVisualFallback
              title={project.title}
              schematicType={project.schematicType}
            />
          )}
        </div>

        {/* Case Study Body */}
        <div className="p-6 md:p-8 space-y-8">
          <div>
            <h2
              id="project-modal-title"
              className="font-display text-2xl md:text-3xl font-bold tracking-tight text-zinc-950 mb-3"
            >
              {project.title}
            </h2>
            <p className="text-base text-zinc-600 leading-relaxed">
              {project.summary}
            </p>
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-3 gap-4 py-5 border-y border-zinc-200">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <div className="font-display text-xl md:text-2xl font-bold text-zinc-950 tabular-nums">
                  {metric.value}
                </div>
                <div className="text-xs text-zinc-500 mt-0.5">{metric.label}</div>
              </div>
            ))}
          </div>

          {/* Interactive Case Study Tabs */}
          <div>
            <div
              role="tablist"
              aria-label="Case study sections"
              className="inline-flex items-center gap-1 p-1 bg-zinc-100 border border-zinc-200/80 rounded-lg mb-6"
            >
              {(
                [
                  { id: 'overview', label: 'Problem & Solution' },
                  { id: 'architecture', label: 'System Architecture' },
                  { id: 'modules', label: 'Core Modules' },
                ] as { id: ModalTab; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    activeTab === tab.id
                      ? 'bg-white text-zinc-950 shadow-sm'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-xl border border-zinc-200 bg-[#FAFAFB]">
                  <h3 className="font-display text-sm font-semibold text-zinc-950 mb-2">
                    Operational Challenge
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {project.challenge}
                  </p>
                </div>
                <div className="p-5 rounded-xl border border-zinc-200 bg-[#FAFAFB]">
                  <h3 className="font-display text-sm font-semibold text-zinc-950 mb-2">
                    Engineered Solution
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'architecture' && (
              <div className="space-y-4">
                <div className="p-5 rounded-xl border border-zinc-200 bg-[#FAFAFB]">
                  <h3 className="font-display text-sm font-semibold text-zinc-950 mb-2">
                    Technical Design
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {project.architectureSummary}
                  </p>
                </div>
                <div className="p-5 rounded-xl border border-zinc-200 bg-white">
                  <h3 className="font-display text-sm font-semibold text-zinc-950 mb-2">
                    Technology Stack
                  </h3>
                  <p className="text-sm font-mono text-zinc-700 leading-relaxed">
                    {project.stack.join(' · ')}
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'modules' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.modules.map((mod) => (
                  <div
                    key={mod.name}
                    className="p-5 rounded-xl border border-zinc-200 bg-[#FAFAFB] space-y-1.5"
                  >
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                      <h3 className="font-display text-sm font-semibold text-zinc-950">
                        {mod.name}
                      </h3>
                    </div>
                    <p className="text-sm text-zinc-600 leading-relaxed pl-6">
                      {mod.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
