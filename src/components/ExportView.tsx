import React, { useState } from 'react';
import { Download, Sparkles, Code, Check } from 'lucide-react';
import { Model } from '../types';

interface ExportViewProps {
  models: Model[];
}

export const ExportView: React.FC<ExportViewProps> = ({ models }) => {
  const [selectedModel, setSelectedModel] = useState(models[0]?.name || 'MedLlama-3B-v1');
  const [format, setFormat] = useState('GGUF (llama.cpp / Ollama)');
  const [quantization, setQuantization] = useState('Q4_K_M (4-bit)');
  const [exporting, setExporting] = useState(false);
  const [exported, setExported] = useState(false);

  const handleExport = () => {
    setExporting(true);
    setTimeout(() => {
      setExporting(false);
      setExported(true);
    }, 1500);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-mono">
          <Download className="w-3.5 h-3.5" />
          <span>Model Export & Quantization</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white mt-1">Export Studio</h1>
        <p className="text-slate-400 text-sm">
          Export trained models to GGUF, ONNX, Safetensors, or PyTorch format with INT4/INT8 quantization for local inference.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-6">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            Export Configuration
          </h2>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-mono font-semibold uppercase text-slate-400 mb-1.5">Model to Export</label>
              <select
                value={selectedModel}
                onChange={e => setSelectedModel(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-indigo-500"
              >
                {models.map(m => (
                  <option key={m.id} value={m.name}>{m.name} ({m.parameters})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-mono font-semibold uppercase text-slate-400 mb-1.5">Target Format</label>
              <select
                value={format}
                onChange={e => setFormat(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-indigo-500"
              >
                <option>GGUF (llama.cpp / Ollama)</option>
                <option>Safetensors (Hugging Face)</option>
                <option>ONNX Runtime</option>
                <option>PyTorch State Dict (.pt)</option>
              </select>
            </div>

            <div>
              <label className="block font-mono font-semibold uppercase text-slate-400 mb-1.5">Quantization Level</label>
              <select
                value={quantization}
                onChange={e => setQuantization(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-indigo-500"
              >
                <option>Q4_K_M (4-bit Recommended)</option>
                <option>Q5_K_M (5-bit High Accuracy)</option>
                <option>Q8_0 (8-bit)</option>
                <option>FP16 (Unquantized)</option>
              </select>
            </div>

            <div className="pt-4">
              <button
                onClick={handleExport}
                disabled={exporting}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
              >
                {exporting ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    <span>Compiling GGUF & Quantizing...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Generate & Download Export Package</span>
                  </>
                )}
              </button>
            </div>

            {exported && (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center gap-2">
                <Check className="w-5 h-5 flex-shrink-0" />
                <span>Export package generated successfully! Model ready for Ollama (`ollama create`).</span>
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 flex flex-col space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Code className="w-5 h-5 text-emerald-400" />
            Ollama / llama.cpp Integration
          </h2>
          <div className="flex-1 rounded-xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs text-emerald-300 overflow-x-auto">
            <pre>{`# Modelfile generated by 11toAI Studio
FROM ./${selectedModel.toLowerCase()}_${quantization.toLowerCase().slice(0,5)}.gguf

TEMPLATE """{{ if .System }}<|im_start|>system
{{ .System }}<|im_end|>
{{ end }}{{ if .Prompt }}<|im_start|>user
{{ .Prompt }}<|im_end|>
{{ end }}{{ if .Response }}<|im_start|>assistant
{{ .Response }}<|im_end|>
{{ end }}"""

PARAMETER stop "<|im_end|>"
PARAMETER temperature 0.7
`}</pre>
          </div>
        </div>
      </div>
    </div>
  );
};
