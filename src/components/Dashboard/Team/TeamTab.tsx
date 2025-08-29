import React from 'react';
import TeamGrid from './TeamGrid';
import OperationsPanel from './OperationsPanel';

export default function TeamTab() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Team & Operations</h2>
        <p className="text-slate-400">
          Manage AI research team members and monitor ongoing security operations
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TeamGrid />
        <OperationsPanel />
      </div>
    </div>
  );
}