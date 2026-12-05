import React, { useState } from 'react';
import { Terminal as TerminalIcon, X, Send } from 'lucide-react';

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TerminalModal: React.FC<TerminalModalProps> = ({ isOpen, onClose }) => {
  const [command, setCommand] = useState('');
  const [logs, setLogs] = useState<string[]>([
    '11toAI Studio v1.0.0 (CUDA 12.4, PyTorch 2.4.0)',
    'Connected to NVIDIA A100-SXM4-40GB cluster worker.',
    'Type "help" for available commands.'
  ]);

  if (!isOpen) return null;

  const handleRunCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim()) return;

    const cmd = command.trim();
    setCommand('');
    setLogs(prev => [...prev, `$ ${cmd}`]);

    setTimeout(() => {
      if (cmd === 'help') {
        setLogs(prev => [...prev, 'Available commands: nvidia-smi, torch-check, train --help, ls datasets, clear']);
      } else if (cmd === 'nvidia-smi') {
        setLogs(prev => [...prev, 'GPU 0: NVIDIA A100-SXM4-40GB | Temp: 62C | VRAM: 21400MB / 40960MB | Util: 68%']);
      } else if (cmd === 'torch-check') {
        setLogs(prev => [...prev, 'PyTorch version: 2.4.0+cu124 | CUDA available: True | Device count: 1']);
      } else if (cmd === 'clear') {
        setLogs(['11toAI Studio v1.0.0 (CUDA 12.4, PyTorch 2.4.0)']);
      } else {
        setLogs(prev => [...prev, `command executed: ${cmd}. Status: OK.`]);
      }
    }, 200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[500px]">
        {/* Terminal Header */}
        <div className="h-12 bg-slate-900 border-b border-slate-800 px-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
            <TerminalIcon className="w-4 h-4 text-indigo-400" />
            <span>11toAI Studio — Secure Worker Terminal</span>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-white transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Terminal output */}
        <div className="flex-1 p-4 font-mono text-xs text-indigo-300 overflow-y-auto space-y-1">
          {logs.map((log, idx) => (
            <div key={idx} className={log.startsWith('$') ? 'text-white' : 'text-slate-300'}>{log}</div>
          ))}
        </div>

        {/* Terminal input */}
        <form onSubmit={handleRunCommand} className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
          <span className="text-indigo-400 font-mono text-xs">$</span>
          <input
            type="text"
            placeholder="Type command (e.g. nvidia-smi, torch-check, help)..."
            value={command}
            onChange={e => setCommand(e.target.value)}
            autoFocus
            className="flex-1 bg-transparent border-none text-slate-200 font-mono text-xs focus:outline-none"
          />
          <button type="submit" className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-medium">
            Run
          </button>
        </form>
      </div>
    </div>
  );
};
