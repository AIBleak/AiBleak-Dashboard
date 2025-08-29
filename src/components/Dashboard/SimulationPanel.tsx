import React, { useState } from 'react';
import { Play, Pause, Square, BarChart3, Settings } from 'lucide-react';

const simulations = [
  {
    id: 1,
    name: 'Advanced Persistent Threat',
    status: 'running',
    progress: 67,
    vulnerabilities: 12,
    riskScore: 8.4,
  },
  {
    id: 2,
    name: 'Social Engineering Campaign',
    status: 'completed',
    progress: 100,
    vulnerabilities: 23,
    riskScore: 9.1,
  },
  {
    id: 3,
    name: 'Network Penetration Test',
    status: 'pending',
    progress: 0,
    vulnerabilities: 0,
    riskScore: 0,
  },
];

export default function SimulationPanel() {
  const [selectedSim, setSelectedSim] = useState(simulations[0]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running':
        return 'text-blue-400 bg-blue-900/20';
      case 'completed':
        return 'text-green-400 bg-green-900/20';
      case 'pending':
        return 'text-yellow-400 bg-yellow-900/20';
      default:
        return 'text-slate-400 bg-slate-700/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running':
        return <Pause className="h-4 w-4" />;
      case 'completed':
        return <Square className="h-4 w-4" />;
      case 'pending':
        return <Play className="h-4 w-4" />;
      default:
        return <Play className="h-4 w-4" />;
    }
  };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">AI Simulation Control</h3>
        <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
          <Settings className="h-5 w-5" />
        </button>
      </div>

      <div className="space-y-4 mb-6">
        {simulations.map((sim) => (
          <div
            key={sim.id}
            onClick={() => setSelectedSim(sim)}
            className={`p-4 rounded-lg cursor-pointer transition-all ${
              selectedSim.id === sim.id
                ? 'border-2 border-primary-start bg-slate-750'
                : 'border border-slate-600 hover:border-slate-500'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-white">{sim.name}</h4>
              <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(sim.status)}`}>
                {sim.status}
              </span>
            </div>
            
            {sim.status === 'running' && (
              <div className="mb-2">
                <div className="flex justify-between text-sm text-slate-400 mb-1">
                  <span>Progress</span>
                  <span>{sim.progress}%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${sim.progress}%` }}
                  ></div>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Vulnerabilities: {sim.vulnerabilities}</span>
              <span className="text-slate-400">Risk Score: {sim.riskScore}/10</span>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-700 pt-4">
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary-gradient hover:opacity-90 text-white rounded-lg transition-all">
            {getStatusIcon(selectedSim.status)}
            <span>
              {selectedSim.status === 'running' ? 'Pause' : selectedSim.status === 'completed' ? 'Restart' : 'Start'}
            </span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 border border-slate-600 text-slate-300 hover:text-white hover:border-slate-500 rounded-lg transition-colors">
            <BarChart3 className="h-4 w-4" />
            <span>View Report</span>
          </button>
        </div>
      </div>
    </div>
  );
}