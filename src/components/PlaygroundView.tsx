import React, { useState } from 'react';
import { MessageSquare, Send, Sparkles, Sliders, RotateCcw, Cpu } from 'lucide-react';
import { Model } from '../types';

interface PlaygroundViewProps {
  models: Model[];
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  metrics?: {
    latencyMs: number;
    tokensPerSec: number;
    totalTokens: number;
    modelUsed: string;
  };
}

export const PlaygroundView: React.FC<PlaygroundViewProps> = ({ models }) => {
  const [selectedModel, setSelectedModel] = useState(models[0]?.name || 'MedLlama-3B-v1');
  const [systemPrompt, setSystemPrompt] = useState('You are an advanced medical and scientific AI assistant trained inside 11toAI Studio.');
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(1024);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Model loaded successfully into VRAM. Ready for inference.',
      metrics: { latencyMs: 240, tokensPerSec: 68.4, totalTokens: 14, modelUsed: selectedModel }
    }
  ]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || loading) return;

    const userText = inputMessage;
    setInputMessage('');
    setMessages(prev => [...prev, { role: 'user', content: userText }]);
    setLoading(true);

    try {
      const res = await fetch('/api/playground/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: userText,
          modelId: selectedModel,
          systemPrompt,
          temperature,
          maxTokens
        })
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error);

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: data.text,
          metrics: data.metrics
        }
      ]);
    } catch (err: any) {
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: `Error during inference: ${err.message}`
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-400 text-xs font-mono">
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Interactive LLM Playground</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white mt-1">Model Playground</h1>
        <p className="text-slate-400 text-sm">
          Test trained Transformer models, adjust sampling temperature, top-p, and inspect real-time inference latency.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left: Hyperparameter Controls */}
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-6">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Sliders className="w-4 h-4 text-violet-400" />
            Inference Parameters
          </h2>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-mono font-semibold uppercase text-slate-400 mb-1.5">Select Model</label>
              <select
                value={selectedModel}
                onChange={e => setSelectedModel(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-violet-500"
              >
                {models.map(m => (
                  <option key={m.id} value={m.name}>{m.name} ({m.parameters})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-mono font-semibold uppercase text-slate-400 mb-1.5">System Prompt</label>
              <textarea
                value={systemPrompt}
                onChange={e => setSystemPrompt(e.target.value)}
                rows={4}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 focus:outline-none focus:border-violet-500 resize-none"
              />
            </div>

            <div>
              <div className="flex justify-between font-mono mb-1.5">
                <span className="text-slate-400">Temperature</span>
                <span className="text-slate-200">{temperature}</span>
              </div>
              <input
                type="range"
                min="0"
                max="1.5"
                step="0.1"
                value={temperature}
                onChange={e => setTemperature(Number(e.target.value))}
                className="w-full accent-violet-500"
              />
            </div>

            <div>
              <div className="flex justify-between font-mono mb-1.5">
                <span className="text-slate-400">Max Tokens</span>
                <span className="text-slate-200">{maxTokens}</span>
              </div>
              <input
                type="number"
                value={maxTokens}
                onChange={e => setMaxTokens(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-violet-500"
              />
            </div>
          </div>
        </div>

        {/* Right: Chat Interface */}
        <div className="lg:col-span-3 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col h-[650px]">
          {/* Messages area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div
                  className={`max-w-2xl rounded-2xl p-4 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/20'
                      : 'bg-slate-950 border border-slate-800 text-slate-200'
                  }`}
                >
                  <div className="font-semibold text-xs opacity-70 mb-1 font-mono">
                    {msg.role === 'user' ? 'You' : selectedModel}
                  </div>
                  <div className="whitespace-pre-wrap">{msg.content}</div>

                  {msg.metrics && (
                    <div className="mt-3 pt-3 border-t border-slate-800 flex flex-wrap gap-4 text-[11px] font-mono text-slate-400">
                      <span>Latency: <strong className="text-slate-200">{msg.metrics.latencyMs}ms</strong></span>
                      <span>Speed: <strong className="text-emerald-400">{msg.metrics.tokensPerSec} tok/s</strong></span>
                      <span>Tokens: <strong className="text-violet-400">{msg.metrics.totalTokens}</strong></span>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-slate-400 text-xs font-mono py-2">
                <span className="w-3 h-3 rounded-full border-2 border-violet-500 border-t-transparent animate-spin" />
                <span>Running inference on GPU worker...</span>
              </div>
            )}
          </div>

          {/* Input box */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-800 bg-slate-950/60 flex items-center gap-3">
            <input
              type="text"
              placeholder={`Send a prompt to ${selectedModel}...`}
              value={inputMessage}
              onChange={e => setInputMessage(e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-violet-500"
            />
            <button
              type="submit"
              disabled={loading || !inputMessage.trim()}
              className="px-5 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-medium text-sm shadow-lg shadow-violet-600/30 transition-all flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
