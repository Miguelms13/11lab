import React from 'react';
import { Project, TrainingJob } from '../types';
import { FolderKanban, Plus, Bell, Sparkles, Cpu, ChevronDown } from 'lucide-react';

interface HeaderProps {
  projects: Project[];
  activeProject: Project | null;
  setActiveProject: (p: Project) => void;
  activeJobs: TrainingJob[];
  onNewProject: () => void;
  onOpenTerminal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  projects,
  activeProject,
  setActiveProject,
  activeJobs,
  onNewProject,
  onOpenTerminal
}) => {
  const [dropdownOpen, setDropdownOpen] = React.useState(false);
  const runningJobsCount = activeJobs.filter(j => j.status === 'Running').length;

  return (
    <header className="h-16 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Project selector & active context */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 text-sm transition-all"
          >
            <FolderKanban className="w-4 h-4 text-indigo-400" />
            <span className="font-medium">{activeProject ? activeProject.name : 'Select Project'}</span>
            <ChevronDown className="w-4 h-4 text-slate-400 ml-1" />
          </button>

          {dropdownOpen && (
            <div className="absolute top-full left-0 mt-2 w-72 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl py-2 z-50">
              <div className="px-3 py-1.5 text-[10px] font-mono font-semibold uppercase text-slate-400">
                Active Projects ({projects.length})
              </div>
              {projects.map(p => (
                <button
                  key={p.id}
                  onClick={() => {
                    setActiveProject(p);
                    setDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-xs flex flex-col hover:bg-slate-800/80 transition-colors ${
                    activeProject?.id === p.id ? 'bg-indigo-600/10 text-indigo-400 font-medium' : 'text-slate-300'
                  }`}
                >
                  <span className="font-medium truncate">{p.name}</span>
                  <span className="text-[10px] text-slate-400 truncate">{p.description}</span>
                </button>
              ))}
              <div className="border-t border-slate-800 mt-1 pt-1 px-2">
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    onNewProject();
                  }}
                  className="w-full text-left px-2 py-1.5 text-xs text-indigo-400 hover:bg-indigo-600/10 rounded-lg flex items-center gap-1.5 font-medium"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Create New Project
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Running training jobs indicator badge */}
        {runningJobsCount > 0 && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium animate-pulse">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>{runningJobsCount} Training Job{runningJobsCount > 1 ? 's' : ''} Active</span>
          </div>
        )}
      </div>

      {/* Right side actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenTerminal}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 text-xs font-mono transition-all"
        >
          <span className="text-indigo-400">$</span>
          <span>Terminal</span>
        </button>

        <button
          onClick={onNewProject}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium shadow-lg shadow-indigo-600/20 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </button>

        <div className="h-6 w-px bg-slate-800" />

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center text-white text-xs font-bold ring-2 ring-indigo-500/30">
            AI
          </div>
        </div>
      </div>
    </header>
  );
};
