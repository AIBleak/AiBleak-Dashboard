import React, { useState } from 'react';
import { Shield, CheckCircle, AlertCircle, Clock } from 'lucide-react';

interface ComplianceStandard {
  id: string;
  name: string;
  description: string;
  progress: number;
  totalRequirements: number;
  completedRequirements: number;
  status: 'compliant' | 'partial' | 'non-compliant';
  lastAudit: string;
}

const standards: ComplianceStandard[] = [
  {
    id: 'iso27001',
    name: 'ISO 27001',
    description: 'Information Security Management System',
    progress: 85,
    totalRequirements: 114,
    completedRequirements: 97,
    status: 'partial',
    lastAudit: '2024-01-10'
  },
  {
    id: 'gdpr',
    name: 'GDPR',
    description: 'General Data Protection Regulation',
    progress: 92,
    totalRequirements: 47,
    completedRequirements: 43,
    status: 'compliant',
    lastAudit: '2024-01-08'
  },
  {
    id: 'nist',
    name: 'NIST CSF',
    description: 'Cybersecurity Framework',
    progress: 78,
    totalRequirements: 108,
    completedRequirements: 84,
    status: 'partial',
    lastAudit: '2024-01-12'
  },
  {
    id: 'sox',
    name: 'SOX',
    description: 'Sarbanes-Oxley Act',
    progress: 95,
    totalRequirements: 32,
    completedRequirements: 30,
    status: 'compliant',
    lastAudit: '2024-01-05'
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'compliant':
      return 'text-green-400 bg-green-900/20';
    case 'partial':
      return 'text-orange-400 bg-orange-900/20';
    case 'non-compliant':
      return 'text-red-400 bg-red-900/20';
    default:
      return 'text-slate-400 bg-slate-700/20';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'compliant':
      return <CheckCircle className="h-5 w-5" />;
    case 'partial':
      return <Clock className="h-5 w-5" />;
    case 'non-compliant':
      return <AlertCircle className="h-5 w-5" />;
    default:
      return <Shield className="h-5 w-5" />;
  }
};

export default function ComplianceTracker() {
  const [selectedStandard, setSelectedStandard] = useState<ComplianceStandard | null>(null);

  const overallProgress = Math.round(
    standards.reduce((sum, std) => sum + std.progress, 0) / standards.length
  );

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Compliance Progress Tracker</h3>
        <div className="flex items-center space-x-2">
          <div className="text-right">
            <p className="text-2xl font-bold text-white">{overallProgress}%</p>
            <p className="text-xs text-slate-400">Overall Compliance</p>
          </div>
          <div className="w-16 h-16 relative">
            <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-700"
                stroke="currentColor"
                strokeWidth="3"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-green-400"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray={`${overallProgress}, 100`}
                strokeLinecap="round"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {standards.map((standard) => (
          <div
            key={standard.id}
            onClick={() => setSelectedStandard(standard)}
            className={`p-4 rounded-lg cursor-pointer transition-all border ${
              selectedStandard?.id === standard.id
                ? 'border-red-500 bg-red-900/10'
                : 'border-slate-600 hover:border-slate-500'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${getStatusColor(standard.status)}`}>
                  {getStatusIcon(standard.status)}
                </div>
                <div>
                  <h4 className="font-medium text-white">{standard.name}</h4>
                  <p className="text-xs text-slate-400">{standard.description}</p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(standard.status)}`}>
                {standard.status}
              </span>
            </div>
            
            <div className="mb-2">
              <div className="flex justify-between text-sm text-slate-400 mb-1">
                <span>Progress</span>
                <span>{standard.progress}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${standard.progress}%` }}
                ></div>
              </div>
            </div>
            
            <div className="flex justify-between text-xs text-slate-500">
              <span>{standard.completedRequirements}/{standard.totalRequirements} requirements</span>
              <span>Last audit: {new Date(standard.lastAudit).toLocaleDateString()}</span>
            </div>
          </div>
        ))}
      </div>

      {selectedStandard && (
        <div className="border-t border-slate-700 pt-4">
          <h4 className="font-semibold text-white mb-3">
            {selectedStandard.name} Details
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <p className="text-slate-400">Completion Rate</p>
              <p className="text-white font-medium">{selectedStandard.progress}%</p>
            </div>
            <div>
              <p className="text-slate-400">Requirements Met</p>
              <p className="text-white font-medium">
                {selectedStandard.completedRequirements}/{selectedStandard.totalRequirements}
              </p>
            </div>
            <div>
              <p className="text-slate-400">Status</p>
              <p className="text-white font-medium capitalize">{selectedStandard.status}</p>
            </div>
            <div>
              <p className="text-slate-400">Last Audit</p>
              <p className="text-white font-medium">
                {new Date(selectedStandard.lastAudit).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}