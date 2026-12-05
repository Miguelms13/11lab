/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { ModelBuilderView } from './components/ModelBuilderView';
import { DatasetManagerView } from './components/DatasetManagerView';
import { TrainingEngineView } from './components/TrainingEngineView';
import { GpuComputeView } from './components/GpuComputeView';
import { PlaygroundView } from './components/PlaygroundView';
import { EvaluationView } from './components/EvaluationView';
import { ExportView } from './components/ExportView';
import { ApiDeployView } from './components/ApiDeployView';
import { ProjectModal } from './components/ProjectModal';
import { TerminalModal } from './components/TerminalModal';
import { Project, Model, Dataset, TrainingJob, GpuNode, ApiKey } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [models, setModels] = useState<Model[]>([]);
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [trainingJobs, setTrainingJobs] = useState<TrainingJob[]>([]);
  const [gpuNodes, setGpuNodes] = useState<GpuNode[]>([]);
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);

  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  // Fetch initial store state from Express backend
  useEffect(() => {
    fetch('/api/store')
      .then(res => res.json())
      .then(data => {
        if (data.projects) setProjects(data.projects);
        if (data.projects?.[0]) setActiveProject(data.projects[0]);
        if (data.models) setModels(data.models);
        if (data.datasets) setDatasets(data.datasets);
        if (data.trainingJobs) setTrainingJobs(data.trainingJobs);
        if (data.gpuNodes) setGpuNodes(data.gpuNodes);
        if (data.apiKeys) setApiKeys(data.apiKeys);
      })
      .catch(err => console.error('Failed to load store from backend:', err));
  }, []);

  const handleProjectCreated = (newProj: Project) => {
    setProjects(prev => [newProj, ...prev]);
    setActiveProject(newProj);
  };

  const handleModelCreated = (newModel: Model) => {
    setModels(prev => [newModel, ...prev]);
  };

  const handleDatasetAdded = (newDs: Dataset) => {
    setDatasets(prev => [newDs, ...prev]);
  };

  const handleStartTrainingJob = (newJob: TrainingJob) => {
    setTrainingJobs(prev => [newJob, ...prev]);
  };

  const handleUpdateJobStatus = (id: string, action: string) => {
    setTrainingJobs(prev => prev.map(j => {
      if (j.id === id) {
        return {
          ...j,
          status: action === 'cancel' ? 'Cancelled' : action === 'pause' ? 'Paused' : 'Running'
        };
      }
      return j;
    }));
  };

  const handleAddApiKey = (newKey: ApiKey) => {
    setApiKeys(prev => [newKey, ...prev]);
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      {/* Sidebar Navigation */}
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header
          projects={projects}
          activeProject={activeProject}
          setActiveProject={setActiveProject}
          activeJobs={trainingJobs}
          onNewProject={() => setIsProjectModalOpen(true)}
          onOpenTerminal={() => setIsTerminalOpen(true)}
        />

        <main className="flex-1 overflow-y-auto">
          {currentView === 'dashboard' && (
            <DashboardView
              project={activeProject}
              models={models}
              datasets={datasets}
              trainingJobs={trainingJobs}
              gpuNodes={gpuNodes}
              onNavigate={setCurrentView}
            />
          )}

          {currentView === 'builder' && (
            <ModelBuilderView
              project={activeProject}
              onModelCreated={handleModelCreated}
            />
          )}

          {currentView === 'datasets' && (
            <DatasetManagerView
              project={activeProject}
              datasets={datasets}
              onDatasetAdded={handleDatasetAdded}
            />
          )}

          {currentView === 'training' && (
            <TrainingEngineView
              project={activeProject}
              trainingJobs={trainingJobs}
              models={models}
              onStartJob={handleStartTrainingJob}
              onUpdateJobStatus={handleUpdateJobStatus}
            />
          )}

          {currentView === 'gpu' && (
            <GpuComputeView gpuNodes={gpuNodes} />
          )}

          {currentView === 'playground' && (
            <PlaygroundView models={models} />
          )}

          {currentView === 'evaluation' && (
            <EvaluationView models={models} />
          )}

          {currentView === 'export' && (
            <ExportView models={models} />
          )}

          {currentView === 'api' && (
            <ApiDeployView apiKeys={apiKeys} onAddKey={handleAddApiKey} />
          )}
        </main>
      </div>

      {/* Modals */}
      <ProjectModal
        isOpen={isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
        onProjectCreated={handleProjectCreated}
      />

      <TerminalModal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
      />
    </div>
  );
}
