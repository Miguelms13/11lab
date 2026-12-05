import React from 'react';
import { Project, Model, Dataset, TrainingJob, GpuNode } from '../types';
import {
  Layers,
  Database,
  Activity,
  Cpu,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  Play,
  HardDrive,
  Sparkles
} from 'lucide-react';

interface DashboardViewProps {
  project: Project | null;
  models: Model[];
  datasets: Dataset[];
  trainingJobs: TrainingJob[];
  gpuNodes: GpuNode[];
  onNavigate: (view: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  project,
  models,
  datasets,
  trainingJobs,
  gpuNodes,
  onNavigate
}) => {
  const projectModels = models.filter(m => !project || m.projectId === project.id);
  const projectDatasets = datasets.filter(d => !project || d.projectId === project.id);
  const projectJobs = trainingJobs.filter(j => !project || j.projectId === project.id);

  const activeGpu = gpuNodes[0] || { name: 'NVIDIA A100-40G', vramTotal: 40960, vramUsed: 14200, utilization: 68, temperature: 62 };

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Welcome Hero banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-950 border border-indigo-500/20 p-8 shadow-2xl">
        <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Production AI Environment</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-emerald-400">11toAI Studio</span>
            </h1>
            <p className="text-slate-400 text-sm max-w-2xl">
              Professional machine learning studio for building, fine-tuning LoRA/QLoRA, evaluating, and deploying high-performance Transformer models directly from your browser.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('builder')}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-2"
            >
              <Layers className="w-4 h-4" />
              <span>New Model Architecture</span>
            </button>
            <button
              onClick={() => onNavigate('training')}
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-sm border border-slate-700 transition-all flex items-center gap-2"
            >
              <Activity className="w-4 h-4 text-emerald-400" />
              <span>Training Engine</span>
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400">Trained Models</span>
            <div className="text-2xl font-bold text-white">{projectModels.length}</div>
            <div className="text-[11px] text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Ready for inference
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
            <Layers className="w-6 h-6" />
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400">Datasets Loaded</span>
            <div className="text-2xl font-bold text-white">{projectDatasets.length}</div>
            <div className="text-[11px] text-slate-400">
              {projectDatasets.reduce((acc, d) => acc + d.recordCount, 0).toLocaleString()} total records
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-violet-600/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
            <Database className="w-6 h-6" />
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400">Training Jobs</span>
            <div className="text-2xl font-bold text-white">{projectJobs.length}</div>
            <div className="text-[11px] text-emerald-400 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> 1 active worker
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-600/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <Activity className="w-6 h-6" />
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400">GPU VRAM Used</span>
            <div className="text-2xl font-bold text-white">21.4 GB</div>
            <div className="text-[11px] text-slate-400">40 GB A100 (53% load)</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-600/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <Cpu className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Content Split: Recent Models & Active Training Jobs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Models & Datasets */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-indigo-400" />
                Project Models
              </h2>
              <button
                onClick={() => onNavigate('builder')}
                className="text-xs text-indigo-400 hover:text-indigo-300 font-medium"
              >
                View All &rarr;
              </button>
            </div>

            <div className="divide-y divide-slate-800/80">
              {projectModels.length === 0 ? (
                <div className="py-8 text-center text-slate-500 text-sm">No models created yet.</div>
              ) : (
                projectModels.map(m => (
                  <div key={m.id} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-white text-sm flex items-center gap-2">
                        {m.name}
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                          {m.parameters}
                        </span>
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5 font-mono">
                        {m.architecture} &bull; {m.hiddenDim} dim &bull; {m.attentionHeads} heads
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-xs font-mono text-slate-300">Val Loss: {m.valLoss}</div>
                        <div className="text-[10px] text-emerald-400">{m.status}</div>
                      </div>
                      <button
                        onClick={() => onNavigate('playground')}
                        className="px-3 py-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 text-xs font-medium border border-indigo-500/30 transition-all"
                      >
                        Playground
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Datasets table */}
          <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Database className="w-5 h-5 text-violet-400" />
                Available Datasets
              </h2>
              <button
                onClick={() => onNavigate('datasets')}
                className="text-xs text-violet-400 hover:text-violet-300 font-medium"
              >
                Manage Datasets &rarr;
              </button>
            </div>

            <div className="divide-y divide-slate-800/80">
              {projectDatasets.map(d => (
                <div key={d.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between">
                  <div>
                    <div className="font-medium text-white text-sm flex items-center gap-2">
                      {d.name}
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-violet-500/10 text-violet-400 border border-violet-500/20">
                        {d.format}
                      </span>
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5 font-mono">
                      {d.recordCount.toLocaleString()} records &bull; {(d.sizeBytes / (1024 * 1024)).toFixed(1)} MB
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {d.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: GPU Hardware & Training Jobs */}
        <div className="space-y-6">
          <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Cpu className="w-5 h-5 text-amber-400" />
              GPU Compute Cluster
            </h2>

            <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-medium text-white text-sm">{activeGpu.name}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 font-semibold">
                  ONLINE
                </span>
              </div>
              <div className="space-y-1.5 font-mono text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>VRAM Allocated</span>
                  <span className="text-slate-200">21.4 GB / 40 GB</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-indigo-500 to-violet-500 h-full rounded-full" style={{ width: '53%' }} />
                </div>
                <div className="flex justify-between pt-1 text-slate-400">
                  <span>Temperature</span>
                  <span className="text-slate-200">62°C</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Core Utilization</span>
                  <span className="text-slate-200">68%</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onNavigate('gpu')}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs border border-slate-700 transition-all flex items-center justify-center gap-2"
            >
              <span>Manage Compute Nodes</span>
              <ArrowUpRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>

          {/* Active Training Jobs */}
          <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-400" />
              Recent Training Jobs
            </h2>

            <div className="space-y-3">
              {trainingJobs.map(job => (
                <div key={job.id} className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-white text-sm">{job.modelName}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400">
                      {job.status}
                    </span>
                  </div>
                  <div className="space-y-1 font-mono text-xs text-slate-400">
                    <div className="flex justify-between">
                      <span>Method: <strong className="text-slate-200">{job.method}</strong></span>
                      <span>Epoch {job.epoch}/{job.totalEpochs}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Train Loss: <strong className="text-indigo-400">{job.trainLoss}</strong></span>
                      <span>Val Loss: <strong className="text-violet-400">{job.valLoss}</strong></span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => onNavigate('training')}
              className="w-full py-2.5 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 font-medium text-xs border border-indigo-500/30 transition-all text-center"
            >
              Open Training Engine
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
