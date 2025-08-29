import React from 'react';
import { Shield, AlertTriangle, Target, Activity } from 'lucide-react';

const metrics = [
  {
    title: 'Active Threats',
    value: '12',
    change: '+3',
    trend: 'up',
    icon: AlertTriangle,
    color: 'text-red-400',
    bgColor: 'bg-red-900/20',
  },
  {
    title: 'Systems Protected',
    value: '1,847',
    change: '+127',
    trend: 'up',
    icon: Shield,
    color: 'text-green-400',
    bgColor: 'bg-green-900/20',
  },
  {
    title: 'Simulations Run',
    value: '234',
    change: '+18',
    trend: 'up',
    icon: Target,
    color: 'text-blue-400',
    bgColor: 'bg-blue-900/20',
  },
  {
    title: 'Risk Score',
    value: '67',
    change: '-5',
    trend: 'down',
    icon: Activity,
    color: 'text-orange-400',
    bgColor: 'bg-orange-900/20',
  },
];

export default function MetricsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {metrics.map((metric, index) => {
        const Icon = metric.icon;
        return (
          <div
            key={index}
            className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:bg-slate-750 transition-colors"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                <Icon className={`h-6 w-6 ${metric.color}`} />
              </div>
              <span
                className={`text-sm font-medium px-2 py-1 rounded ${
                  metric.trend === 'up'
                    ? 'text-green-400 bg-green-900/20'
                    : 'text-red-400 bg-red-900/20'
                } ${metric.trend === 'down' && metric.title === 'Risk Score' ? 'text-green-400 bg-green-900/20' : ''}`}
              >
                {metric.change}
              </span>
            </div>
            <div>
              <p className="text-2xl font-bold text-white mb-1">{metric.value}</p>
              <p className="text-sm text-slate-400">{metric.title}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}