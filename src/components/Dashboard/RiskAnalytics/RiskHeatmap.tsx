import React, { useState } from "react";
import { Server, Database, Globe, Shield } from "lucide-react";

interface SystemRisk {
  id: string;
  name: string;
  type: "web" | "database" | "network" | "endpoint";
  riskLevel: number;
  vulnerabilities: number;
  lastScan: string;
}

const systems: SystemRisk[] = [
  {
    id: "1",
    name: "Web Server 01",
    type: "web",
    riskLevel: 85,
    vulnerabilities: 12,
    lastScan: "2 hours ago",
  },
  {
    id: "2",
    name: "Database Cluster",
    type: "database",
    riskLevel: 92,
    vulnerabilities: 18,
    lastScan: "1 hour ago",
  },
  {
    id: "3",
    name: "API Gateway",
    type: "network",
    riskLevel: 67,
    vulnerabilities: 8,
    lastScan: "30 min ago",
  },
  {
    id: "4",
    name: "User Endpoints",
    type: "endpoint",
    riskLevel: 45,
    vulnerabilities: 5,
    lastScan: "15 min ago",
  },
  {
    id: "5",
    name: "Admin Panel",
    type: "web",
    riskLevel: 78,
    vulnerabilities: 10,
    lastScan: "45 min ago",
  },
  {
    id: "6",
    name: "File Storage",
    type: "database",
    riskLevel: 34,
    vulnerabilities: 3,
    lastScan: "1 hour ago",
  },
];

const getRiskColor = (riskLevel: number) => {
  if (riskLevel >= 80) return "bg-primary-gradient";
  if (riskLevel >= 60) return "bg-orange-500";
  if (riskLevel >= 40) return "bg-yellow-500";
  return "bg-green-500";
};

const getSystemIcon = (type: string) => {
  switch (type) {
    case "web":
      return <Globe className='h-6 w-6' />;
    case "database":
      return <Database className='h-6 w-6' />;
    case "network":
      return <Server className='h-6 w-6' />;
    case "endpoint":
      return <Shield className='h-6 w-6' />;
    default:
      return <Server className='h-6 w-6' />;
  }
};

export default function RiskHeatmap() {
  const [selectedSystem, setSelectedSystem] = useState<SystemRisk | null>(null);

  return (
    <div className='bg-slate-800 border border-slate-700 rounded-lg p-6'>
      <div className='flex items-center justify-between mb-6'>
        <h3 className='text-lg font-semibold text-white'>
          Enterprise Risk Heatmap
        </h3>
        <div className='flex items-center space-x-4 text-sm'>
          <div className='flex items-center space-x-2'>
            <div className='w-3 h-3 bg-green-500 rounded'></div>
            <span className='text-slate-400'>Low (0-39)</span>
          </div>
          <div className='flex items-center space-x-2'>
            <div className='w-3 h-3 bg-yellow-500 rounded'></div>
            <span className='text-slate-400'>Medium (40-59)</span>
          </div>
          <div className='flex items-center space-x-2'>
            <div className='w-3 h-3 bg-orange-500 rounded'></div>
            <span className='text-slate-400'>High (60-79)</span>
          </div>
          <div className='flex items-center space-x-2'>
            <div className='w-3 h-3 bg-primary-gradient rounded'></div>
            <span className='text-slate-400'>Critical (80+)</span>
          </div>
        </div>
      </div>

      <div className='grid grid-cols-2 md:grid-cols-3 gap-4 mb-6'>
        {systems.map((system) => (
          <div
            key={system.id}
            onClick={() => setSelectedSystem(system)}
            className={`p-4 rounded-lg cursor-pointer transition-all border-2 ${
              selectedSystem?.id === system.id
                ? "border-primary-start bg-slate-750"
                : "border-transparent hover:border-slate-600"
            }`}
          >
            <div className='flex items-center justify-between mb-3'>
              <div className='text-white'>{getSystemIcon(system.type)}</div>
              <div
                className={`w-4 h-4 rounded-full ${getRiskColor(
                  system.riskLevel
                )}`}
              ></div>
            </div>
            <h4 className='font-medium text-white text-sm mb-1'>
              {system.name}
            </h4>
            <div className='flex justify-between text-xs text-slate-400'>
              <span>Risk: {system.riskLevel}%</span>
              <span>{system.vulnerabilities} vulns</span>
            </div>
          </div>
        ))}
      </div>

      {selectedSystem && (
        <div className='border-t border-slate-700 pt-4'>
          <h4 className='font-semibold text-white mb-3'>
            System Details: {selectedSystem.name}
          </h4>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-4 text-sm'>
            <div>
              <p className='text-slate-400'>Risk Level</p>
              <p className='text-white font-medium'>
                {selectedSystem.riskLevel}%
              </p>
            </div>
            <div>
              <p className='text-slate-400'>Vulnerabilities</p>
              <p className='text-white font-medium'>
                {selectedSystem.vulnerabilities}
              </p>
            </div>
            <div>
              <p className='text-slate-400'>System Type</p>
              <p className='text-white font-medium capitalize'>
                {selectedSystem.type}
              </p>
            </div>
            <div>
              <p className='text-slate-400'>Last Scan</p>
              <p className='text-white font-medium'>
                {selectedSystem.lastScan}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
