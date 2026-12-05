import React, { useState } from 'react';
import { Activity, Play, Pause, Square, Sparkles, CheckCircle2, Cpu, Download } from 'lucide-react';
import { Project, TrainingJob, Model } from '../types';

interface TrainingEngineViewProps {
  project: Project | null;
  trainingJobs: TrainingJob[];
  models: Model[];
  onStartJob: (job: TrainingJob) => void;
  onUpdateJobStatus: (id: string, action: string) => void;
}

export const TrainingEngineView: React.FC<TrainingEngineViewProps> = ({
  project,
  trainingJobs,
  models,
  onStartJob,
  onUpdateJobStatus
}) => {
  const [method, setMethod] = useState('QLoRA');
  const [selectedModel, setSelectedModel] = useState(models[0]?.name || 'MedLlama-3B-v1');
  const [learningRate, setLearningRate] = useState('2e-4');
  const [epochs, setEpochs] = useState(3);
  const [batchSize, setBatchSize] = useState(4);
  const [loraRank, setLoraRank] = useState(16);

  const projectJobs = trainingJobs.filter(j => !project || j.projectId === project.id);
  const activeJob = projectJobs[0] || {
    id: 'job-1',
    modelName: selectedModel,
    method,
    status: 'Running',
    epoch: 2,
    totalEpochs: epochs,
    step: 940,
    totalSteps: 1420,
    trainLoss: 1.34,
    valLoss: 1.42,
    lr: learningRate,
    gpuVramUsed: '21.4 GB / 40 GB',
    gpuUtil: 98,
    elapsedTime: '32m 14s',
    eta: '14m 20s'
  };

  const handleStartTraining = () => {
    const newJob: TrainingJob = {
      id: `job-${Date.now()}`,
      projectId: project ? project.id : 'proj-1',
      modelName: selectedModel,
      method,
      status: 'Running',
      epoch: 1,
      totalEpochs: epochs,
      step: 0,
      totalSteps: 800,
      trainLoss: 2.75,
      valLoss: 2.89,
      lr: learningRate,
      gpuVramUsed: '22.1 GB / 40 GB',
      gpuUtil: 99,
      elapsedTime: '0m 12s',
      eta: '18m 40s',
      createdAt: new Date().toISOString()
    };
    onStartJob(newJob);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
            <Activity className="w-3.5 h-3.5" />
            <span>PyTorch & QLoRA Engine</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white mt-1">Training Engine</h1>
          <p className="text-slate-400 text-sm">
            Execute distributed PyTorch training jobs, Supervised Fine-Tuning (SFT), LoRA and 4-bit QLoRA with real-time loss metrics.
          </p>
        </div>
        <button
          onClick={handleStartTraining}
          className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm shadow-lg shadow-emerald-600/30 transition-all flex items-center gap-2"
        >
          <Play className="w-4 h-4 fill-white" />
          <span>Start New Training Job</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Hyperparameters configuration */}
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-6">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-emerald-400" />
            Hyperparameters & Method
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-mono font-semibold uppercase text-slate-400 mb-1.5">Training Method</label>
              <select
                value={method}
                onChange={e => setMethod(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-emerald-500"
              >
                <option>QLoRA (4-bit Quantized)</option>
                <option>LoRA (Parameter-Efficient)</option>
                <option>Supervised Fine-Tuning (SFT)</option>
                <option>Pretraining from scratch</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono font-semibold uppercase text-slate-400 mb-1.5">Target Model</label>
              <select
                value={selectedModel}
                onChange={e => setSelectedModel(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-emerald-500"
              >
                {models.map(m => (
                  <option key={m.id} value={m.name}>{m.name} ({m.parameters})</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono font-semibold uppercase text-slate-400 mb-1.5">Learning Rate</label>
                <input
                  type="text"
                  value={learningRate}
                  onChange={e => setLearningRate(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm font-mono focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold uppercase text-slate-400 mb-1.5">Epochs ({epochs})</label>
                <input
                  type="number"
                  value={epochs}
                  onChange={e => setEpochs(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm font-mono focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono font-semibold uppercase text-slate-400 mb-1.5">Batch Size</label>
                <input
                  type="number"
                  value={batchSize}
                  onChange={e => setBatchSize(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm font-mono focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold uppercase text-slate-400 mb-1.5">LoRA Rank (r)</label>
                <input
                  type="number"
                  value={loraRank}
                  onChange={e => setLoraRank(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm font-mono focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Live Training Monitor */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Activity className="w-5 h-5 text-emerald-400" />
                  Live Training Monitor: {activeJob.modelName}
                </h2>
                <p className="text-xs text-slate-400 font-mono mt-0.5">Method: {activeJob.method}</p>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  {activeJob.status}
                </span>
                <button
                  onClick={() => onUpdateJobStatus(activeJob.id, 'pause')}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all"
                  title="Pause Job"
                >
                  <Pause className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onUpdateJobStatus(activeJob.id, 'cancel')}
                  className="p-2 rounded-xl bg-red-600/20 hover:bg-red-600/30 text-red-400 transition-all"
                  title="Cancel Job"
                >
                  <Square className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="rounded-xl bg-slate-950 border border-slate-800 p-4">
                <div className="text-[11px] font-mono text-slate-400 uppercase">Training Loss</div>
                <div className="text-xl font-bold text-indigo-400 mt-1 font-mono">{activeJob.trainLoss}</div>
              </div>
              <div className="rounded-xl bg-slate-950 border border-slate-800 p-4">
                <div className="text-[11px] font-mono text-slate-400 uppercase">Validation Loss</div>
                <div className="text-xl font-bold text-violet-400 mt-1 font-mono">{activeJob.valLoss}</div>
              </div>
              <div className="rounded-xl bg-slate-950 border border-slate-800 p-4">
                <div className="text-[11px] font-mono text-slate-400 uppercase">Epoch Progress</div>
                <div className="text-xl font-bold text-white mt-1 font-mono">{activeJob.epoch} / {activeJob.totalEpochs}</div>
              </div>
              <div className="rounded-xl bg-slate-950 border border-slate-800 p-4">
                <div className="text-[11px] font-mono text-slate-400 uppercase">Elapsed / ETA</div>
                <div className="text-xs font-bold text-emerald-400 mt-1.5 font-mono">{activeJob.elapsedTime} / {activeJob.eta}</div>
              </div>
            </div>

            {/* Simulated Loss Curve Chart */}
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Loss Curve (Step {activeJob.step} / {activeJob.totalSteps || 1420})</span>
                <span className="text-emerald-400">GPU VRAM: {activeJob.gpuVramUsed}</span>
              </div>
              <div className="h-44 w-full flex items-end gap-1.5 pt-4">
                {[2.9, 2.7, 2.4, 2.1, 1.9, 1.8, 1.6, 1.5, 1.42, 1.38, 1.34].map((loss, idx) => {
                  const heightPct = Math.max(15, Math.min(95, (loss / 3.0) * 100));
                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                      <div className="text-[10px] font-mono text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">{loss}</div>
                      <div
                        className="w-full bg-gradient-to-t from-indigo-600 to-violet-500 rounded-t-lg transition-all duration-500"
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
