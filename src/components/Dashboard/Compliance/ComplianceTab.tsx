import React from 'react';
import ComplianceTracker from './ComplianceTracker';
import SecurityChecklist from './SecurityChecklist';
import AdvisoryPanel from './AdvisoryPanel';

export default function ComplianceTab() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Compliance & Advisory</h2>
        <p className="text-slate-400">
          Monitor compliance status and receive AI-powered security recommendations
        </p>
      </div>

      <ComplianceTracker />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SecurityChecklist />
        <AdvisoryPanel />
      </div>
    </div>
  );
}