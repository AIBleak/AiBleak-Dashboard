import React from 'react';
import SimulationControl from './SimulationControl';
import AttackVisualizer from './AttackVisualizer';
import ThreatLog from './ThreatLog';

export default function ThreatSimulationTab() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Threat Simulation</h2>
        <p className="text-slate-400">
          Run and analyze offensive AI-driven attack simulations in real-time
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SimulationControl />
        <AttackVisualizer />
      </div>

      <ThreatLog />
    </div>
  );
}