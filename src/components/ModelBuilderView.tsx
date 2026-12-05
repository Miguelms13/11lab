import React, { useState } from 'react';
import { Layers, Sparkles, Code, Cpu, Check, Copy } from 'lucide-react';
import { Project, Model } from '../types';

interface ModelBuilderViewProps {
  project: Project | null;
  onModelCreated: (model: Model) => void;
}

export const ModelBuilderView: React.FC<ModelBuilderViewProps> = ({ project, onModelCreated }) => {
  const [modelName, setModelName] = useState('Custom-Transformer-1.5B');
  const [architecture, setArchitecture] = useState('Transformer (Decoder-only)');
  const [parameters, setParameters] = useState('1.5B');
  const [hiddenDim, setHiddenDim] = useState(2048);
  const [attentionHeads, setAttentionHeads] = useState(24);
  const [maxContext, setMaxContext] = useState(8192);
  const [vocabSize, setVocabSize] = useState(49152);
  const [activation, setActivation] = useState('SwiGLU');
  const [normalization, setNormalization] = useState('RMSNorm');
  const [copied, setCopied] = useState(false);

  const presets = [
    { name: 'Micro (0.5B)', params: '0.5B', dim: 1024, heads: 16, ctx: 4096 },
    { name: 'Compact (1.5B)', params: '1.5B', dim: 2048, heads: 24, ctx: 8192 },
    { name: 'Standard (3B)', params: '3.2B', dim: 3072, heads: 32, ctx: 8192 },
    { name: 'Large (7B)', params: '7.0B', dim: 4096, heads: 32, ctx: 16384 },
  ];

  const applyPreset = (p: typeof presets[0]) => {
    setParameters(p.params);
    setHiddenDim(p.dim);
    setAttentionHeads(p.heads);
    setMaxContext(p.ctx);
    setModelName(`Model-${p.params}-${Date.now().toString().slice(-4)}`);
  };

  const generatedPyTorchCode = `import torch
import torch.nn as nn
from transformers import PreTrainedModel, PretrainedConfig

class ModelConfig(PretrainedConfig):
    model_type = "custom_transformer"
    def __init__(
        self,
        vocab_size=${vocabSize},
        hidden_size=${hiddenDim},
        num_attention_heads=${attentionHeads},
        max_position_embeddings=${maxContext},
        hidden_act="${activation}",
        rms_norm_eps=1e-5,
        **kwargs
    ):
        super().__init__(**kwargs)
        self.vocab_size = vocab_size
        self.hidden_size = hidden_size
        self.num_attention_heads = num_attention_heads
        self.max_position_embeddings = max_position_embeddings
        self.hidden_act = hidden_act
        self.rms_norm_eps = rms_norm_eps

print("Architecture configured successfully for ${modelName} (${parameters} parameters).")
`;

  const handleCreateModel = () => {
    const newModel: Model = {
      id: `mod-${Date.now()}`,
      projectId: project ? project.id : 'proj-1',
      name: modelName,
      architecture,
      parameters,
      hiddenDim,
      attentionHeads,
      maxContext,
      vocabSize,
      status: 'Ready',
      valLoss: 1.55,
      createdAt: new Date().toISOString(),
    };
    onModelCreated(newModel);
    alert(`Model architecture "${modelName}" created successfully!`);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-mono">
            <Layers className="w-3.5 h-3.5" />
            <span>Architecture Designer</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white mt-1">Model Builder</h1>
          <p className="text-slate-400 text-sm">
            Design custom Transformer architectures, define hidden dimensions, attention heads, and export PyTorch code.
          </p>
        </div>
        <button
          onClick={handleCreateModel}
          className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          <span>Save & Initialize Weights</span>
        </button>
      </div>

      {/* Presets */}
      <div className="space-y-3">
        <label className="text-xs font-mono font-semibold uppercase text-slate-400">Architecture Presets</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {presets.map(p => (
            <button
              key={p.name}
              onClick={() => applyPreset(p)}
              className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-indigo-500/50 text-left transition-all space-y-1 group"
            >
              <div className="font-bold text-white text-sm group-hover:text-indigo-400 transition-colors">{p.name}</div>
              <div className="text-xs text-slate-400 font-mono">Hidden Dim: {p.dim} &bull; Heads: {p.heads}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Configuration Form */}
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-6">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-indigo-400" />
            Model Parameters & Layers
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-mono font-semibold uppercase text-slate-400 mb-1.5">Model Name</label>
              <input
                type="text"
                value={modelName}
                onChange={e => setModelName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono font-semibold uppercase text-slate-400 mb-1.5">Architecture Type</label>
                <select
                  value={architecture}
                  onChange={e => setArchitecture(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-indigo-500"
                >
                  <option>Transformer (Decoder-only)</option>
                  <option>Transformer (Encoder-Decoder)</option>
                  <option>Mixture of Experts (MoE)</option>
                  <option>State Space Model (Mamba)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold uppercase text-slate-400 mb-1.5">Parameter Scale</label>
                <select
                  value={parameters}
                  onChange={e => setParameters(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-indigo-500"
                >
                  <option>0.5B</option>
                  <option>1.5B</option>
                  <option>3.2B</option>
                  <option>7.0B</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono font-semibold uppercase text-slate-400 mb-1.5">Hidden Dimension ({hiddenDim})</label>
                <input
                  type="number"
                  value={hiddenDim}
                  onChange={e => setHiddenDim(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm font-mono focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold uppercase text-slate-400 mb-1.5">Attention Heads ({attentionHeads})</label>
                <input
                  type="number"
                  value={attentionHeads}
                  onChange={e => setAttentionHeads(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm font-mono focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono font-semibold uppercase text-slate-400 mb-1.5">Max Context Length</label>
                <select
                  value={maxContext}
                  onChange={e => setMaxContext(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm font-mono focus:outline-none focus:border-indigo-500"
                >
                  <option value={2048}>2048 tokens</option>
                  <option value={4096}>4096 tokens</option>
                  <option value={8192}>8192 tokens</option>
                  <option value={16384}>16384 tokens</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold uppercase text-slate-400 mb-1.5">Vocabulary Size</label>
                <input
                  type="number"
                  value={vocabSize}
                  onChange={e => setVocabSize(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm font-mono focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono font-semibold uppercase text-slate-400 mb-1.5">Activation Function</label>
                <select
                  value={activation}
                  onChange={e => setActivation(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-indigo-500"
                >
                  <option>SwiGLU</option>
                  <option>GELU</option>
                  <option>ReLU</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold uppercase text-slate-400 mb-1.5">Normalization</label>
                <select
                  value={normalization}
                  onChange={e => setNormalization(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-indigo-500"
                >
                  <option>RMSNorm</option>
                  <option>LayerNorm</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Right: PyTorch Code Preview */}
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Code className="w-5 h-5 text-emerald-400" />
              Generated PyTorch Definition
            </h2>
            <button
              onClick={() => {
                navigator.clipboard.writeText(generatedPyTorchCode);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
              className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono flex items-center gap-1.5 transition-all"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Code'}</span>
            </button>
          </div>

          <div className="flex-1 rounded-xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs text-indigo-300 overflow-x-auto">
            <pre>{generatedPyTorchCode}</pre>
          </div>

          <div className="text-xs text-slate-400 space-y-1">
            <div className="font-semibold text-slate-300">Architecture Features:</div>
            <div>&bull; Supports Hugging Face Transformers & PyTorch `nn.Module` integration</div>
            <div>&bull; FlashAttention-2 compatibility enabled by default</div>
            <div>&bull; Ready for Supervised Fine-Tuning (SFT) & LoRA adapters</div>
          </div>
        </div>
      </div>
    </div>
  );
};
