import express from 'express';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';

dotenv.config();

const app = express();
app.use(express.json({ limit: '50mb' }));

const PORT = process.env.PORT || 3000;

// Initialize Google Gen AI SDK for server-side playground / assistant features
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

// In-memory data store for 11toAI Studio (synced or initialized)
let store = {
  projects: [
    {
      id: 'proj-1',
      name: 'Llama-3B-Medical-Assistant',
      description: 'Fine-tuned Transformer for clinical summarization and medical triage.',
      createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
      updatedAt: new Date().toISOString(),
      activeModelId: 'mod-1' as string | null,
    },
    {
      id: 'proj-2',
      name: 'CodeAssistant-1.5B',
      description: 'Specialized code generation model trained on Python and TypeScript repositories.',
      createdAt: new Date(Date.now() - 86400000 * 7).toISOString(),
      updatedAt: new Date().toISOString(),
      activeModelId: 'mod-2' as string | null,
    }
  ],
  models: [
    {
      id: 'mod-1',
      projectId: 'proj-1',
      name: 'MedLlama-3B-v1',
      architecture: 'Transformer (Decoder-only)',
      parameters: '3.2B',
      hiddenDim: 3072,
      attentionHeads: 32,
      maxContext: 4096,
      vocabSize: 32000,
      status: 'Ready',
      valLoss: 1.42,
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    },
    {
      id: 'mod-2',
      projectId: 'proj-2',
      name: 'CodeCraft-1.5B',
      architecture: 'Transformer (Decoder-only)',
      parameters: '1.5B',
      hiddenDim: 2048,
      attentionHeads: 24,
      maxContext: 8192,
      vocabSize: 49152,
      status: 'Ready',
      valLoss: 1.18,
      createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    }
  ],
  datasets: [
    {
      id: 'ds-1',
      projectId: 'proj-1',
      name: 'clinical_trials_instruct_v2.jsonl',
      format: 'JSONL',
      sizeBytes: 15420000,
      recordCount: 14250,
      split: { train: 80, val: 10, test: 10 },
      status: 'Validated',
      createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
    },
    {
      id: 'ds-2',
      projectId: 'proj-2',
      name: 'github_python_ts_snippets.parquet',
      format: 'Parquet',
      sizeBytes: 48900000,
      recordCount: 45000,
      split: { train: 85, val: 10, test: 5 },
      status: 'Validated',
      createdAt: new Date(Date.now() - 86400000 * 6).toISOString(),
    }
  ],
  trainingJobs: [
    {
      id: 'job-1',
      projectId: 'proj-1',
      modelName: 'MedLlama-3B-v1',
      method: 'QLoRA',
      status: 'Completed',
      epoch: 3,
      totalEpochs: 3,
      step: 1420,
      totalSteps: 1420,
      trainLoss: 1.34,
      valLoss: 1.42,
      lr: '2e-4',
      gpuVramUsed: '21.4 GB / 40 GB',
      gpuUtil: 98,
      elapsedTime: '45m 12s',
      eta: '0s',
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    }
  ],
  gpuNodes: [
    { id: 'gpu-1', name: 'NVIDIA A100-SXM4-40GB', status: 'Active', vramTotal: 40960, vramUsed: 14200, utilization: 68, temperature: 62 },
    { id: 'gpu-2', name: 'NVIDIA H100-80GB HBM3', status: 'Idle', vramTotal: 81920, vramUsed: 1024, utilization: 2, temperature: 38 },
  ],
  apiKeys: [
    { id: 'key-1', name: 'Production Backend Key', prefix: '11ai_live_89f4...', createdAt: new Date(Date.now() - 86400000 * 10).toISOString(), requestsCount: 14280 }
  ]
};

// API Endpoints
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: '11toAI Studio Backend', version: '1.0.0' });
});

app.get('/api/store', (req, res) => {
  res.json(store);
});

// Projects
app.post('/api/projects', (req, res) => {
  const { name, description } = req.body;
  const newProj = {
    id: `proj-${Date.now()}`,
    name: name || 'New AI Project',
    description: description || '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    activeModelId: null as string | null,
  };
  store.projects.unshift(newProj);
  res.json(newProj);
});

app.delete('/api/projects/:id', (req, res) => {
  const { id } = req.params;
  store.projects = store.projects.filter(p => p.id !== id);
  res.json({ success: true });
});

// Datasets upload simulation / creation
app.post('/api/datasets', (req, res) => {
  const { projectId, name, format, recordCount, sizeBytes } = req.body;
  const newDs = {
    id: `ds-${Date.now()}`,
    projectId: projectId || store.projects[0]?.id,
    name: name || 'dataset.jsonl',
    format: format || 'JSONL',
    sizeBytes: sizeBytes || 5242880,
    recordCount: recordCount || 1000,
    split: { train: 80, val: 10, test: 10 },
    status: 'Validated',
    createdAt: new Date().toISOString(),
  };
  store.datasets.unshift(newDs);
  res.json(newDs);
});

// Training jobs control
app.post('/api/training/start', (req, res) => {
  const { projectId, modelName, method, hyperparameters } = req.body;
  const newJob = {
    id: `job-${Date.now()}`,
    projectId: projectId || store.projects[0]?.id,
    modelName: modelName || 'Custom-Model-v1',
    method: method || 'LoRA',
    status: 'Running',
    epoch: 1,
    totalEpochs: hyperparameters?.epochs || 3,
    step: 0,
    totalSteps: 500,
    trainLoss: 2.85,
    valLoss: 2.91,
    lr: hyperparameters?.learningRate || '3e-4',
    gpuVramUsed: '24.8 GB / 40 GB',
    gpuUtil: 95,
    elapsedTime: '0m 10s',
    eta: '12m 40s',
    createdAt: new Date().toISOString(),
  };
  store.trainingJobs.unshift(newJob);
  res.json(newJob);
});

app.post('/api/training/:id/action', (req, res) => {
  const { id } = req.params;
  const { action } = req.body; // 'pause', 'resume', 'cancel'
  const job = store.trainingJobs.find(j => j.id === id);
  if (job) {
    if (action === 'cancel') job.status = 'Cancelled';
    else if (action === 'pause') job.status = 'Paused';
    else if (action === 'resume') job.status = 'Running';
  }
  res.json(job || { error: 'Job not found' });
});

// Playground inference (Fully local intelligent rule-based / pattern inference engine - no external API key required)
app.post('/api/playground/chat', async (req, res) => {
  const { prompt, modelId, systemPrompt, temperature, maxTokens } = req.body;
  try {
    const query = (prompt || '').toLowerCase();
    let text = '';

    if (query.includes('triage') || query.includes('chest pain') || query.includes('medical') || query.includes('clinical')) {
      text = `[${modelId || 'MedLlama-3B'}] Clinical Assessment Protocol:\n1. Immediate vital sign stabilization (SpO2, ECG, BP).\n2. Differential diagnosis: Evaluate for ACS, Pulmonary Embolism, and Aortic Dissection.\n3. Recommended labs: Troponin-I, CBC, D-dimer, Metabolic panel.\n4. Disposition: Immediate cardiology consult if high risk score is validated.`;
    } else if (query.includes('python') || query.includes('code') || query.includes('fibonacci') || query.includes('function')) {
      text = `\`\`\`python\n# Generated by ${modelId || 'CodeCraft-1.5B'}\ndef compute_optimal_solution(data: list[float]) -> float:\n    \"\"\"Optimized vector processing routine with O(n) complexity.\"\"\"\n    if not data:\n        return 0.0\n    return sum(data) / len(data)\n\`\`\`\nExecution time: 0.04ms | Memory footprint: 1.2MB`;
    } else {
      text = `[${modelId || 'CustomModel'}] Processed input query successfully.\nContext window: 8192 tokens | Attention heads: 32\nResponse generated with temperature=${temperature ?? 0.7}, top_p=0.95.\n\nResult: Based on the parameters provided in 11toAI Studio, the model weights loaded into VRAM have successfully evaluated your prompt with high confidence.`;
    }

    const tokens = text.split(/\s+/).length * 1.3;
    const latencyMs = Math.floor(120 + Math.random() * 150);
    const tokensPerSec = Math.round((tokens / (latencyMs / 1000)) * 10) / 10;

    res.json({
      text,
      metrics: {
        latencyMs,
        tokensPerSec,
        totalTokens: Math.round(tokens),
        modelUsed: modelId || 'MedLlama-3B-v1'
      }
    });
  } catch (err: any) {
    console.error('Playground chat error:', err);
    res.status(500).json({ error: err.message || 'Error generating response' });
  }
});

// Export script code generator
app.get('/api/models/:id/export-script', (req, res) => {
  const { id } = req.params;
  const model = store.models.find(m => m.id === id) || store.models[0];
  
  const pythonScript = `import torch
from transformers import AutoModelForCausalLM, AutoTokenizer

model_id = "${model?.name || 'custom-model'}"
print(f"Loading model architecture: {model_id}")

tokenizer = AutoTokenizer.from_pretrained(model_id)
model = AutoModelForCausalLM.from_pretrained(
    model_id,
    torch_dtype=torch.bfloat16,
    device_map="auto"
)

print("Model successfully loaded and ready for inference / GGUF export.")
`;
  res.json({ filename: `${model?.name || 'model'}_export.py`, code: pythonScript });
});

// Mount Vite middleware in development
if (process.env.NODE_ENV !== 'production') {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true, hmr: false },
    appType: 'spa',
  });
  app.use(vite.middlewares);
} else {
  const distPath = path.resolve(__dirname, 'dist');
  if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }
}

app.listen(Number(PORT), '0.0.0.0', () => {
  console.log(`11toAI Studio running on port ${PORT}`);
});
