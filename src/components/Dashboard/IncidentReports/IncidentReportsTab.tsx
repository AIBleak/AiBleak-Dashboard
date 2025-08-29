import React, { useState } from 'react';
import IncidentTimeline from './IncidentTimeline';
import ReportTable from './ReportTable';
import ExportPanel from './ExportPanel';
import { Calendar, Table } from 'lucide-react';

export default function IncidentReportsTab() {
  const [viewMode, setViewMode] = useState<'timeline' | 'table'>('timeline');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Incident Reports</h2>
          <p className="text-slate-400">
            Track and analyze security incidents, simulations, and vulnerability assessments
          </p>
        </div>
        
        <div className="flex items-center space-x-2 bg-slate-800 rounded-lg p-1">
          <button
            onClick={() => setViewMode('timeline')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-all ${
              viewMode === 'timeline'
                ? 'bg-primary-gradient text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Calendar className="h-4 w-4" />
            <span>Timeline</span>
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-all ${
              viewMode === 'table'
                ? 'bg-primary-gradient text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Table className="h-4 w-4" />
            <span>Table</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {viewMode === 'timeline' ? <IncidentTimeline /> : <ReportTable />}
        </div>
        <div>
          <ExportPanel />
        </div>
      </div>
    </div>
  );
}