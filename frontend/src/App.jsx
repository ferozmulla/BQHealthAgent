import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { ComputeHealthDashboard } from './components/ComputeHealthDashboard';
import { StorageHealthDashboard } from './components/StorageHealthDashboard';
import { JobsHealthDashboard } from './components/JobsHealthDashboard';
import { CudsHealthDashboard } from './components/CudsHealthDashboard';

export default function App() {
  const [activeTab, setActiveTab] = useState('compute');
  const [backendStatus, setBackendStatus] = useState('checking...');

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => setBackendStatus(data.status))
      .catch(() => setBackendStatus('disconnected'));
  }, []);

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {/* Status Indicator Indicator */}
      <div className="flex items-center gap-2 text-xs text-on-surface-variant bg-surface-container-lowest px-3 py-1.5 rounded-full border border-outline-variant w-fit">
        <span
          className={`w-2 h-2 rounded-full ${
            backendStatus === 'ok' ? 'bg-primary' : 'bg-error'
          }`}
        ></span>
        Backend API Status: <span className="font-mono font-bold">{backendStatus}</span>
      </div>

      {/* Dynamic Section Section */}
      {activeTab === 'compute' && <ComputeHealthDashboard />}
      {activeTab === 'storage' && <StorageHealthDashboard />}
      {activeTab === 'jobs' && <JobsHealthDashboard />}
      {activeTab === 'cuds' && <CudsHealthDashboard />}
    </Layout>
  );
}
