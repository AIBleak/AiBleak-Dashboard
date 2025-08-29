import React from 'react';
import { Activity, Clock, User, Target } from 'lucide-react';

interface Operation {
  id: string;
  name: string;
  type: 'simulation' | 'assessment' | 'audit' | 'research';
  assignedTo: string;
  status: 'active' | 'paused' | 'completed';
  progress: number;
  startTime: string;
  estimatedCompletion: string;
}

const operations: Operation[] = [
  {
    id: 'OP-001',
    name: 'Advanced Persistent Threat Simulation',
    type: 'simulation',
    assignedTo: 'Sarah Chen',
    status: 'active',
    progress: 67,
    startTime: '2024-01-15 09:00',
    estimatedCompletion: '2024-01-15 17:00'
  },
  {
    id: 'OP-002',
    name: 'Network Penetration Testing',
    type: 'assessment',
    assignedTo: 'Mike Rodriguez',
    status: 'active',
    progress: 45,
    startTime: '2024-01-15 08:30',
    estimatedCompletion: '2024-01-15 16:30'
  },
  {
    id: 'OP-003',
    name: 'ISO 27001 Compliance Audit',
    type: 'audit',
    assignedTo: 'Alex Kim',
    status: 'paused',
    progress: 23,
    startTime: '2024-01-15 10:00',
    estimatedCompletion: '2024-01-16 14:00'
  },
  {
    id: 'OP-004',
    name: 'AI Adversarial Training Research',
    type: 'research',
    assignedTo: 'Dr. Emily Watson',
    status: 'active',
    progress: 89,
    startTime: '2024-01-14 14:00',
    estimatedCompletion: '2024-01-15 18:00'
  },
];

const typeColors = {
  simulation: 'text-blue-400 bg-blue-900/20',
  assessment: 'text-orange-400 bg-orange-900/20',
  audit: 'text-green-400 bg-green-900/20',
  research: 'text-purple-400 bg-purple-900/20',
};

const statusColors = {
  active: 'text-green-400 bg-green-900/20',
  paused: 'text-yellow-400 bg-yellow-900/20',
  completed: 'text-slate-400 bg-slate-700/20',
};

const typeIcons = {
  simulation: Target,
  assessment: Activity,
  audit: Clock,
  research: User,
};

export default function OperationsPanel() {
  const activeOperations = operations.filter(op => op.status === 'active').length;
  const totalProgress = Math.round(
    operations.reduce((sum, op) => sum + op.progress, 0) / operations.length
  );

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Active Operations</h3>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-lg font-bold text-white">{activeOperations}</p>
            <p className="text-xs text-slate-400">Active</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-white">{totalProgress}%</p>
            <p className="text-xs text-slate-400">Avg Progress</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {operations.map((operation) => {
          const TypeIcon = typeIcons[operation.type];
          
          return (
            <div
              key={operation.id}
              className="border border-slate-700 rounded-lg p-4 hover:border-slate-600 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg ${typeColors[operation.type]}`}>
                    <TypeIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-medium text-white mb-1">{operation.name}</h4>
                    <p className="text-sm text-slate-400">Assigned to: {operation.assignedTo}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${typeColors[operation.type]}`}>
                    {operation.type}
                  </span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${statusColors[operation.status]}`}>
                    {operation.status}
                  </span>
                </div>
              </div>
              
              <div className="mb-3">
                <div className="flex justify-between text-sm text-slate-400 mb-1">
                  <span>Progress</span>
                  <span>{operation.progress}%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${
                      operation.status === 'active' ? 'bg-green-500' :
                      operation.status === 'paused' ? 'bg-yellow-500' : 'bg-slate-500'
                    }`}
                    style={{ width: `${operation.progress}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Started: {new Date(operation.startTime).toLocaleString()}</span>
                <span>ETA: {new Date(operation.estimatedCompletion).toLocaleString()}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-slate-700">
        <div className="grid grid-cols-4 gap-4 text-center text-sm">
          <div>
            <p className="text-blue-400 font-bold">2</p>
            <p className="text-slate-400">Simulations</p>
          </div>
          <div>
            <p className="text-orange-400 font-bold">1</p>
            <p className="text-slate-400">Assessments</p>
          </div>
          <div>
            <p className="text-green-400 font-bold">1</p>
            <p className="text-slate-400">Audits</p>
          </div>
          <div>
            <p className="text-purple-400 font-bold">1</p>
            <p className="text-slate-400">Research</p>
          </div>
        </div>
      </div>
    </div>
  );
}