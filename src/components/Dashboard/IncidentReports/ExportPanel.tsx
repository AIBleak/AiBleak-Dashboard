import React, { useState } from 'react';
import { Download, FileText, Table } from 'lucide-react';

export default function ExportPanel() {
  const [exportFormat, setExportFormat] = useState('pdf');
  const [dateRange, setDateRange] = useState('30d');
  const [includeCharts, setIncludeCharts] = useState(true);
  const [includeDetails, setIncludeDetails] = useState(true);

  const handleExport = () => {
    // Simulate export process
    console.log('Exporting with options:', {
      format: exportFormat,
      dateRange,
      includeCharts,
      includeDetails
    });
  };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Export & Download Panel</h3>
        <div className="flex items-center space-x-2">
          <Download className="h-4 w-4 text-slate-400" />
          <span className="text-sm text-slate-400">Report Generation</span>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-3">
            Export Format
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setExportFormat('pdf')}
              className={`p-4 rounded-lg border transition-all ${
                exportFormat === 'pdf'
                  ? 'border-primary-start bg-primary-start/20 text-white'
                  : 'border-slate-600 hover:border-slate-500 text-slate-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <FileText className="h-5 w-5" />
                <div className="text-left">
                  <p className="font-medium">PDF Report</p>
                  <p className="text-xs text-slate-400">Formatted document</p>
                </div>
              </div>
            </button>
            
            <button
              onClick={() => setExportFormat('csv')}
              className={`p-4 rounded-lg border transition-all ${
                exportFormat === 'csv'
                  ? 'border-primary-start bg-primary-start/20 text-white'
                  : 'border-slate-600 hover:border-slate-500 text-slate-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Table className="h-5 w-5" />
                <div className="text-left">
                  <p className="font-medium">CSV Data</p>
                  <p className="text-xs text-slate-400">Raw data export</p>
                </div>
              </div>
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-3">
            Date Range
          </label>
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="1y">Last Year</option>
            <option value="all">All Time</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-3">
            Include Options
          </label>
          <div className="space-y-3">
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={includeCharts}
                onChange={(e) => setIncludeCharts(e.target.checked)}
                className="w-4 h-4 text-red-600 bg-slate-700 border-slate-600 rounded focus:ring-red-500"
              />
              <span className="text-sm text-slate-300">Include Charts & Visualizations</span>
            </label>
            
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={includeDetails}
                onChange={(e) => setIncludeDetails(e.target.checked)}
                className="w-4 h-4 text-red-600 bg-slate-700 border-slate-600 rounded focus:ring-red-500"
              />
              <span className="text-sm text-slate-300">Include Detailed Analysis</span>
            </label>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-700">
          <button
            onClick={handleExport}
            className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-primary-gradient hover:opacity-90 text-white rounded-lg transition-all"
          >
            <Download className="h-4 w-4" />
            <span>Generate & Download Report</span>
          </button>
          
          <p className="text-xs text-slate-400 text-center mt-2">
            Report will be generated based on selected criteria
          </p>
        </div>
      </div>
    </div>
  );
}