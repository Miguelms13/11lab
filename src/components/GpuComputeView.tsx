import React from 'react';
import { Cpu, Server, Activity, CheckCircle2, Zap } from 'lucide-react';
import { GpuNode } from '../types';

interface GpuComputeViewProps {
  gpuNodes: GpuNode[];
}

export const GpuComputeView: React.FC<GpuComputeViewProps> = ({ gpuNodes }) => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono">
          <Cpu className="w-3.5 h-3.5" />
          <span>Hardware & Infrastructure</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white mt-1">GPU Compute Engine</h1>
        <p className="text-slate-400 text-sm">
          Monitor NVIDIA CUDA worker nodes, VRAM allocation, GPU core utilization, and task queues in real-time.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {gpuNodes.map(node => (
          <div key={node.id} className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-amber-600/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <Cpu className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-base">{node.name}</h3>
                  <div className="text-xs text-slate-400 font-mono">CUDA 12.4 &bull; PCIe Gen5</div>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {node.status}
              </span>
            </div>

            <div className="space-y-4 font-mono text-xs">
              <div className="space-y-1.5">
                <div className="flex justify-between text-slate-400">
                  <span>VRAM Memory ({node.vramUsed} MB / {node.vramTotal} MB)</span>
                  <span className="text-slate-200">{Math.round((node.vramUsed / node.vramTotal) * 100)}%</span>
                </div>
                <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden p-0.5 border border-slate-800">
                  <div
                    className="bg-gradient-to-r from-amber-500 to-emerald-500 h-full rounded-full transition-all"
                    style={{ width: `${(node.vramUsed / node.vramTotal) * 100}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <span className="text-slate-400 uppercase text-[10px]">Core Utilization</span>
                  <div className="text-lg font-bold text-white">{node.utilization}%</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <span className="text-slate-400 uppercase text-[10px]">Temperature</span>
                  <div className="text-lg font-bold text-amber-400">{node.temperature}°C</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
