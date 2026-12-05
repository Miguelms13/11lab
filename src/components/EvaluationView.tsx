import React from 'react';
import { BarChart3, CheckCircle2, Award, Zap } from 'lucide-react';
import { Model } from '../types';

interface EvaluationViewProps {
  models: Model[];
}

export const EvaluationView: React.FC<EvaluationViewProps> = ({ models }) => {
  const benchmarks = [
    { name: 'MMLU (Massive Multitask Language Understanding)', score: '64.8%', baseline: '58.2%', status: 'Passed' },
    { name: 'GSM8K (Grade School Math)', score: '52.4%', baseline: '44.1%', status: 'Passed' },
    { name: 'HumanEval (Python Coding Benchmark)', score: '48.2%', baseline: '39.0%', status: 'Passed' },
    { name: 'Perplexity (Validation Set)', score: '1.42', baseline: '2.18', status: 'Optimal' },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Model Evaluation Suite</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white mt-1">Evaluation & Benchmarks</h1>
        <p className="text-slate-400 text-sm">
          Measure perplexity, accuracy on MMLU, GSM8K, and HumanEval benchmarks, and compare model checkpoints.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {benchmarks.map((b, idx) => (
          <div key={idx} className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase text-slate-400">{b.status}</span>
              <Award className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-white font-mono">{b.score}</div>
              <div className="text-xs text-slate-400 mt-1">{b.name}</div>
            </div>
            <div className="text-xs text-emerald-400 font-mono">
              +{(parseFloat(b.score) - parseFloat(b.baseline)).toFixed(1)}% vs baseline
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
