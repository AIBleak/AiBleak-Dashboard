import React from 'react';
import RiskHeatmap from './RiskHeatmap';
import AnalyticsDashboard from './AnalyticsDashboard';
import VulnerabilityTrend from './VulnerabilityTrend';

export default function RiskAnalyticsTab() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Risk Analytics</h2>
        <p className="text-slate-400">
          Comprehensive risk assessment and vulnerability analysis across enterprise systems
        </p>
      </div>

      <AnalyticsDashboard />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RiskHeatmap />
        <VulnerabilityTrend />
      </div>
    </div>
  );
}