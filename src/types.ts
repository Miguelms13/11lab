export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  activeModelId?: string | null;
}

export interface Model {
  id: string;
  projectId: string;
  name: string;
  architecture: string;
  parameters: string;
  hiddenDim: number;
  attentionHeads: number;
  maxContext: number;
  vocabSize: number;
  status: string;
  valLoss: number;
  createdAt: string;
}

export interface Dataset {
  id: string;
  projectId: string;
  name: string;
  format: string;
  sizeBytes: number;
  recordCount: number;
  split: { train: number; val: number; test: number };
  status: string;
  createdAt: string;
}

export interface TrainingJob {
  id: string;
  projectId: string;
  modelName: string;
  method: string;
  status: string;
  epoch: number;
  totalEpochs: number;
  step: number;
  totalSteps: number;
  trainLoss: number;
  valLoss: number;
  lr: string;
  gpuVramUsed: string;
  gpuUtil: number;
  elapsedTime: string;
  eta: string;
  createdAt: string;
}

export interface GpuNode {
  id: string;
  name: string;
  status: string;
  vramTotal: number;
  vramUsed: number;
  utilization: number;
  temperature: number;
}

export interface ApiKey {
  id: string;
  name: string;
  prefix: string;
  createdAt: string;
  requestsCount: number;
}

export interface AppStore {
  projects: Project[];
  models: Model[];
  datasets: Dataset[];
  trainingJobs: TrainingJob[];
  gpuNodes: GpuNode[];
  apiKeys: ApiKey[];
}
