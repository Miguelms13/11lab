import React, { useState } from 'react';
import { Key, Plus, Copy, Check, Terminal } from 'lucide-react';
import { ApiKey } from '../types';

interface ApiDeployViewProps {
  apiKeys: ApiKey[];
  onAddKey: (key: ApiKey) => void;
}

export const ApiDeployView: React.FC<ApiDeployViewProps> = ({ apiKeys, onAddKey }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCreateKey = () => {
    const newKey: ApiKey = {
      id: `key-${Date.now()}`,
      name: `API Key #${apiKeys.length + 1}`,
      prefix: `11ai_live_${Math.random().toString(36).substring(2, 8)}...`,
      createdAt: new Date().toISOString(),
      requestsCount: 0
    };
    onAddKey(newKey);
  };

  const samplePythonClient = `import requests

API_KEY = "11ai_live_89f4..."
ENDPOINT = "https://api.11toai.studio/v1/chat/completions"

response = requests.post(
    ENDPOINT,
    headers={"Authorization": f"Bearer {API_KEY}"},
    json={
        "model": "MedLlama-3B-v1",
        "messages": [{"role": "user", "content": "Explain clinical triage protocol."}],
        "temperature": 0.7
    }
)
print(response.json())
`;

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-400 text-xs font-mono">
          <Key className="w-3.5 h-3.5" />
          <span>Production Endpoints & APIs</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white mt-1">API & Deployment</h1>
        <p className="text-slate-400 text-sm">
          Generate API keys, manage deployment endpoints, monitor request quotas, and integrate Python clients.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Key className="w-5 h-5 text-violet-400" />
              API Keys
            </h2>
            <button
              onClick={handleCreateKey}
              className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-medium text-xs shadow-lg shadow-violet-600/30 transition-all flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Key</span>
            </button>
          </div>

          <div className="space-y-3">
            {apiKeys.map(k => (
              <div key={k.id} className="rounded-xl bg-slate-950 border border-slate-800 p-4 flex items-center justify-between text-xs">
                <div>
                  <div className="font-semibold text-white">{k.name}</div>
                  <div className="text-slate-400 font-mono mt-0.5">{k.prefix}</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-indigo-400">{k.requestsCount.toLocaleString()} requests</div>
                  <div className="text-[10px] text-slate-500">Active</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Terminal className="w-5 h-5 text-emerald-400" />
            Python Client Integration
          </h2>
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs text-indigo-300 overflow-x-auto">
            <pre>{samplePythonClient}</pre>
          </div>
        </div>
      </div>
    </div>
  );
};
