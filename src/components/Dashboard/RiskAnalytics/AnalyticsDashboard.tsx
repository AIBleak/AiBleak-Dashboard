import React from 'react';
import { TrendingUp, TrendingDown, Shield, AlertTriangle, Clock, Target } from 'lucide-react';

const metrics = [
  {
    title: 'Overall Risk Index',
    value: '7.2',
    unit: '/10',
    change: '-0.3',
    trend: 'down',
    icon: Shield,
    color: 'text-orange-400',
    bgColor: 'bg-orange-900/20',
  },
  {
    title: 'Active Threats',
    value: '23',
    unit: '',
    change: '+5',
    trend: 'up',
    icon: AlertTriangle,
    color: 'text-red-400',
    bgColor: 'bg-red-900/20',
  },
  {
    title: 'Time to Breach',
    value: '4.2',
    unit: 'hrs',
    change: '+1.1',
    trend: 'up',
    icon: Clock,
    color: 'text-green-400',
    bgColor: 'bg-green-900/20',
  },
  {
    title: 'Attack Success Rate',
    value: '12',
    unit: '%',
    change: '-8',
    trend: 'down',
    icon: Target,
    color: 'text-blue-400',
    bgColor: 'bg-blue-900/20',
  },
];

export default function AnalyticsDashboard() {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Key Risk Metrics</h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-slate-400">Real-time Analytics</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          const TrendIcon = metric.trend === 'up' ? TrendingUp : TrendingDown;
          const trendColor = metric.trend === 'up' 
            ? (metric.title === 'Time to Breach' ? 'text-green-400' : 'text-red-400')
            : (metric.title === 'Time to Breach' ? 'text-red-400' : 'text-green-400');
          
          return (
            <div
              key={index}
              className="bg-slate-750 border border-slate-600 rounded-lg p-4 hover:bg-slate-700 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                  <Icon className={`h-5 w-5 ${metric.color}`} />
                </div>
                <div className={`flex items-center space-x-1 text-xs ${trendColor}`}>
                  <TrendIcon className="h-3 w-3" />
                  <span>{metric.change}</span>
                </div>
              </div>
              
              <div>
                <div className="flex items-baseline space-x-1 mb-1">
                  <span className="text-2xl font-bold text-white">{metric.value}</span>
                  <span className="text-sm text-slate-400">{metric.unit}</span>
                </div>
                <p className="text-xs text-slate-400">{metric.title}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-slate-700">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-400">Last Updated</span>
          <span className="text-white">2 minutes ago</span>
        </div>
      </div>
    </div>
  );
}