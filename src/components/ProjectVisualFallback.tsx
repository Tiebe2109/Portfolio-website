import { BookOpen, Layers, Server } from 'lucide-react';

interface ProjectVisualFallbackProps {
  title: string;
  schematicType?: 'curriculum' | 'infrastructure';
}

export function ProjectVisualFallback({ title, schematicType }: ProjectVisualFallbackProps) {
  if (schematicType === 'curriculum') {
    return (
      <div className="w-full h-full bg-[#F4F5F7] flex flex-col justify-between p-6 select-none">
        <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
          <span>Curriculum Architecture</span>
          <span>HTML · CSS · JS</span>
        </div>
        <svg viewBox="0 0 360 160" className="w-full h-auto my-2" role="img" aria-label={title}>
          <rect x="8" y="14" width="104" height="54" rx="8" fill="#FFFFFF" stroke="#D4D4D8" />
          <text x="20" y="37" fill="#09090B" fontSize="11" fontWeight="600">01. Semantic Web</text>
          <text x="20" y="53" fill="#71717A" fontSize="9">HTML5 &amp; Accessibility</text>

          <line x1="112" y1="41" x2="128" y2="41" stroke="#2563EB" strokeWidth="1.5" />

          <rect x="128" y="14" width="104" height="54" rx="8" fill="#FFFFFF" stroke="#2563EB" />
          <text x="140" y="37" fill="#09090B" fontSize="11" fontWeight="600">02. Layout Systems</text>
          <text x="140" y="53" fill="#2563EB" fontSize="9">Grid &amp; Flexbox Labs</text>

          <line x1="232" y1="41" x2="248" y2="41" stroke="#2563EB" strokeWidth="1.5" />

          <rect x="248" y="14" width="104" height="54" rx="8" fill="#FFFFFF" stroke="#D4D4D8" />
          <text x="260" y="37" fill="#09090B" fontSize="11" fontWeight="600">03. Interactive JS</text>
          <text x="260" y="53" fill="#71717A" fontSize="9">DOM &amp; Capstone Apps</text>

          <rect x="8" y="88" width="344" height="58" rx="8" fill="#FFFFFF" stroke="#E4E4E7" />
          <text x="20" y="110" fill="#09090B" fontSize="10.5" fontWeight="600">Lab Evaluation &amp; Project Rubrics</text>
          <rect x="20" y="122" width="180" height="8" rx="4" fill="#E4E4E7" />
          <rect x="20" y="122" width="142" height="8" rx="4" fill="#2563EB" />
          <text x="212" y="130" fill="#52525B" fontSize="9">Abune Gorgorios · Miskaye Hizunan · Bole HS</text>
        </svg>
        <div className="flex items-center gap-2 text-xs text-zinc-600">
          <BookOpen className="w-3.5 h-3.5 text-blue-600" />
          <span>4 Years Practical Instruction Repository</span>
        </div>
      </div>
    );
  }

  if (schematicType === 'infrastructure') {
    return (
      <div className="w-full h-full bg-[#F4F5F7] flex flex-col justify-between p-6 select-none">
        <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
          <span>Infrastructure Topology</span>
          <span>Sure Construction PLC</span>
        </div>
        <svg viewBox="0 0 360 160" className="w-full h-auto my-2" role="img" aria-label={title}>
          <rect x="125" y="10" width="110" height="44" rx="8" fill="#09090B" />
          <text x="144" y="30" fill="#FFFFFF" fontSize="10.5" fontWeight="600">Core Server &amp; NAS</text>
          <text x="148" y="44" fill="#A1A1AA" fontSize="8.5">Backups · Active Directory</text>

          <line x1="180" y1="54" x2="180" y2="78" stroke="#A1A1AA" strokeWidth="1.5" />
          <line x1="65" y1="78" x2="295" y2="78" stroke="#A1A1AA" strokeWidth="1.5" />
          <line x1="65" y1="78" x2="65" y2="96" stroke="#A1A1AA" strokeWidth="1.5" />
          <line x1="180" y1="78" x2="180" y2="96" stroke="#2563EB" strokeWidth="1.5" />
          <line x1="295" y1="78" x2="295" y2="96" stroke="#A1A1AA" strokeWidth="1.5" />

          <rect x="12" y="96" width="106" height="50" rx="8" fill="#FFFFFF" stroke="#D4D4D8" />
          <text x="24" y="118" fill="#09090B" fontSize="10" fontWeight="600">HQ Workstations</text>
          <text x="24" y="133" fill="#71717A" fontSize="8.5">VLAN 10 · Provisioned</text>

          <rect x="127" y="96" width="106" height="50" rx="8" fill="#FFFFFF" stroke="#2563EB" />
          <text x="139" y="118" fill="#09090B" fontSize="10" fontWeight="600">Asset Ledger DB</text>
          <text x="139" y="133" fill="#2563EB" fontSize="8.5">Serials · Licenses · Logs</text>

          <rect x="242" y="96" width="106" height="50" rx="8" fill="#FFFFFF" stroke="#D4D4D8" />
          <text x="254" y="118" fill="#09090B" fontSize="10" fontWeight="600">Site Branches</text>
          <text x="254" y="133" fill="#71717A" fontSize="8.5">Remote Sync &amp; Support</text>
        </svg>
        <div className="flex items-center gap-2 text-xs text-zinc-600">
          <Server className="w-3.5 h-3.5 text-blue-600" />
          <span>Endpoint Inventory &amp; Maintenance Audit</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-zinc-100 to-zinc-200 flex flex-col items-center justify-center p-6 text-center">
      <Layers className="w-7 h-7 text-zinc-400 mb-2" />
      <p className="font-display text-sm font-semibold text-zinc-800">{title}</p>
    </div>
  );
}
