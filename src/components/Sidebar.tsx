import React from 'react';
import {
  LayoutDashboard,
  Layers,
  Database,
  Activity,
  Cpu,
  MessageSquare,
  BarChart3,
  Download,
  Key,
  FolderKanban,
  Sparkles
} from 'lucide-react';

interface SidebarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'builder', label: 'Model Builder', icon: Layers },
    { id: 'datasets', label: 'Dataset Manager', icon: Database },
    { id: 'training', label: 'Training Engine', icon: Activity },
    { id: 'gpu', label: 'GPU Compute', icon: Cpu },
    { id: 'playground', label: 'Model Playground', icon: MessageSquare },
    { id: 'evaluation', label: 'Model Evaluation', icon: BarChart3 },
    { id: 'export', label: 'Export & GGUF', icon: Download },
    { id: 'api', label: 'API & Deploy', icon: Key },
  ];

  return (
    <aside className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col h-screen text-slate-200 select-none">
      {/* Brand header */}
      <div className="h-16 flex items-center px-6 gap-3 border-b border-slate-800/80 bg-slate-900/40">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-emerald-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 text-white font-black text-lg">
          11
        </div>
        <div>
          <div className="font-bold tracking-tight text-white flex items-center gap-1.5">
            11toAI <span className="text-xs px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-400 font-mono font-semibold">STUDIO</span>
          </div>
          <div className="text-[11px] text-slate-400 font-mono">PyTorch & LLM Engine</div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <div className="text-[10px] font-mono font-semibold tracking-wider text-slate-400 px-3 pb-2 uppercase">
          Core Workflows
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-150 ${
                isActive
                  ? 'bg-indigo-600/15 text-indigo-400 border border-indigo-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
              <span>{item.label}</span>
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.8)]" />
              )}
            </button>
          );
        })}
      </div>

      {/* GPU Hardware Status Footer Widget */}
      <div className="p-4 border-t border-slate-800 bg-slate-900/30">
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-3 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              NVIDIA A100-40G
            </span>
            <span className="text-emerald-400 font-mono text-[11px]">CUDA 12.4</span>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-mono text-slate-400">
              <span>VRAM Usage</span>
              <span className="text-slate-200">21.4 / 40 GB (53%)</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-indigo-500 h-full rounded-full" style={{ width: '53%' }} />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
