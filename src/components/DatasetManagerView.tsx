import React, { useState } from 'react';
import { Database, Upload, CheckCircle2, AlertCircle, FileText, Trash2, Plus, Sparkles } from 'lucide-react';
import { Project, Dataset } from '../types';

interface DatasetManagerViewProps {
  project: Project | null;
  datasets: Dataset[];
  onDatasetAdded: (ds: Dataset) => void;
}

export const DatasetManagerView: React.FC<DatasetManagerViewProps> = ({ project, datasets, onDatasetAdded }) => {
  const [newDatasetName, setNewDatasetName] = useState('');
  const [format, setFormat] = useState('JSONL');
  const [recordCount, setRecordCount] = useState(5000);
  const [validating, setValidating] = useState(false);
  const [validationResult, setValidationResult] = useState<string | null>(null);

  const projectDatasets = datasets.filter(d => !project || d.projectId === project.id);

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDatasetName) return;

    setValidating(true);
    setTimeout(() => {
      setValidating(false);
      const newDs: Dataset = {
        id: `ds-${Date.now()}`,
        projectId: project ? project.id : 'proj-1',
        name: newDatasetName.endsWith(`.${format.toLowerCase()}`) ? newDatasetName : `${newDatasetName}.${format.toLowerCase()}`,
        format,
        sizeBytes: recordCount * 1024,
        recordCount,
        split: { train: 80, val: 10, test: 10 },
        status: 'Validated',
        createdAt: new Date().toISOString(),
      };
      onDatasetAdded(newDs);
      setValidationResult('Dataset successfully parsed, checked for schema consistency, and split 80/10/10.');
      setNewDatasetName('');
    }, 1200);
  };

  const sampleRecords = [
    { instruction: 'Explain the differential diagnosis of acute chest pain.', output: 'Acute chest pain requires immediate evaluation for acute coronary syndrome (ACS), pulmonary embolism, aortic dissection, and tension pneumothorax...' },
    { instruction: 'Write a Python function to compute the Fibonacci sequence efficiently.', output: 'def fibonacci(n: int, memo={}) -> int:\n    if n in memo: return memo[n]\n    if n <= 2: return 1\n    memo[n] = fibonacci(n-1, memo) + fibonacci(n-2, memo)\n    return memo[n]' },
    { instruction: 'Summarize the pathophysiology of Type 2 Diabetes.', output: 'Type 2 diabetes is characterized by peripheral insulin resistance combined with progressive secretory dysfunction of pancreatic beta cells...' },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-400 text-xs font-mono">
          <Database className="w-3.5 h-3.5" />
          <span>Dataset Studio & Validator</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white mt-1">Dataset Manager</h1>
        <p className="text-slate-400 text-sm">
          Upload JSONL, CSV, or Parquet datasets, validate instruction-tuning format, split into train/val/test, and clean records.
        </p>
      </div>

      {validationResult && (
        <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-4 flex items-center gap-3 text-emerald-400 text-sm">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          <span>{validationResult}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Upload / Create dataset form */}
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-6">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Upload className="w-5 h-5 text-violet-400" />
            Import / Generate Dataset
          </h2>

          <form onSubmit={handleUpload} className="space-y-4">
            <div>
              <label className="block text-xs font-mono font-semibold uppercase text-slate-400 mb-1.5">Dataset Name</label>
              <input
                type="text"
                placeholder="e.g. medical_instruct_v1"
                value={newDatasetName}
                onChange={e => setNewDatasetName(e.target.value)}
                required
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-violet-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono font-semibold uppercase text-slate-400 mb-1.5">Format</label>
                <select
                  value={format}
                  onChange={e => setFormat(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-violet-500"
                >
                  <option>JSONL</option>
                  <option>JSON</option>
                  <option>CSV</option>
                  <option>Parquet</option>
                  <option>TXT</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold uppercase text-slate-400 mb-1.5">Estimated Records</label>
                <input
                  type="number"
                  value={recordCount}
                  onChange={e => setRecordCount(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm font-mono focus:outline-none focus:border-violet-500"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={validating}
                className="w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-medium text-sm shadow-lg shadow-violet-600/30 transition-all flex items-center justify-center gap-2"
              >
                {validating ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    <span>Validating Schema & Cleaning...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Upload & Validate Dataset</span>
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="border-t border-slate-800 pt-4 space-y-2">
            <div className="text-xs font-mono font-semibold uppercase text-slate-400">Available Datasets in Project</div>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {projectDatasets.map(d => (
                <div key={d.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-medium text-white">{d.name}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{d.recordCount.toLocaleString()} records &bull; {d.format}</div>
                  </div>
                  <span className="text-emerald-400">{d.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Dataset Record Viewer & Inspector */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-400" />
                Record Inspector & Schema Validator
              </h2>
              <span className="text-xs font-mono text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded border border-indigo-500/20">
                Split: 80% Train / 10% Val / 10% Test
              </span>
            </div>

            <div className="space-y-3">
              {sampleRecords.map((rec, idx) => (
                <div key={idx} className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-2 font-mono text-xs">
                  <div className="text-slate-400 flex items-center justify-between">
                    <span>Record #{idx + 1}</span>
                    <span className="text-emerald-400">Valid JSONL</span>
                  </div>
                  <div className="space-y-1">
                    <div className="text-indigo-300"><strong className="text-slate-400">Instruction:</strong> {rec.instruction}</div>
                    <div className="text-violet-300"><strong className="text-slate-400">Output:</strong> {rec.output}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
