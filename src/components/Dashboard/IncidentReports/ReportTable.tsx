import React, { useState } from "react";
import { Search, Download, Eye } from "lucide-react";

interface Report {
  id: string;
  title: string;
  type: "simulation" | "incident" | "vulnerability";
  severity: "critical" | "high" | "medium" | "low";
  date: string;
  status: "completed" | "in-progress" | "pending";
  findings: number;
  analyst: string;
}

const reports: Report[] = [
  {
    id: "RPT-001",
    title: "Q1 Penetration Testing Report",
    type: "simulation",
    severity: "high",
    date: "2024-01-15",
    status: "completed",
    findings: 23,
    analyst: "Sarah Chen",
  },
  {
    id: "RPT-002",
    title: "SQL Injection Incident Analysis",
    type: "incident",
    severity: "critical",
    date: "2024-01-14",
    status: "completed",
    findings: 5,
    analyst: "Mike Rodriguez",
  },
  {
    id: "RPT-003",
    title: "Network Vulnerability Assessment",
    type: "vulnerability",
    severity: "medium",
    date: "2024-01-13",
    status: "in-progress",
    findings: 12,
    analyst: "Alex Kim",
  },
  {
    id: "RPT-004",
    title: "Social Engineering Campaign Results",
    type: "simulation",
    severity: "high",
    date: "2024-01-12",
    status: "completed",
    findings: 18,
    analyst: "Sarah Chen",
  },
];

const typeColors = {
  simulation: "text-blue-400 bg-blue-900/20",
  incident: "text-red-400 bg-red-900/20",
  vulnerability: "text-orange-400 bg-orange-900/20",
};

const severityColors = {
  critical: "text-red-400",
  high: "text-orange-400",
  medium: "text-yellow-400",
  low: "text-green-400",
};

const statusColors = {
  completed: "text-green-400 bg-green-900/20",
  "in-progress": "text-orange-400 bg-orange-900/20",
  pending: "text-slate-400 bg-slate-700/20",
};

export default function ReportTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date");

  const filteredReports = reports
    .filter((report) => {
      const matchesSearch =
        report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === "all" || report.type === typeFilter;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      if (sortBy === "date")
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortBy === "severity") {
        const severityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
        return severityOrder[b.severity] - severityOrder[a.severity];
      }
      return 0;
    });

  return (
    <div className='bg-slate-800 border border-slate-700 rounded-lg p-6'>
      <div className='flex items-center justify-between mb-6'>
        <h3 className='text-lg font-semibold text-white'>
          Detailed Report Table
        </h3>
        <button className='flex items-center space-x-2 px-4 py-2 bg-primary-gradient hover:opacity-90 text-white rounded-lg transition-all'>
          <Download className='h-4 w-4' />
          <span>Export All</span>
        </button>
      </div>

      <div className='flex items-center space-x-4 mb-6'>
        <div className='relative flex-1'>
          <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400' />
          <input
            type='text'
            placeholder='Search reports...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500'
          />
        </div>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className='px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500'
        >
          <option value='all'>All Types</option>
          <option value='simulation'>Simulation</option>
          <option value='incident'>Incident</option>
          <option value='vulnerability'>Vulnerability</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className='px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500'
        >
          <option value='date'>Sort by Date</option>
          <option value='severity'>Sort by Severity</option>
        </select>
      </div>

      <div className='overflow-x-auto'>
        <table className='w-full text-sm'>
          <thead>
            <tr className='border-b border-slate-700'>
              <th className='text-left py-3 px-4 font-medium text-slate-300'>
                Report ID
              </th>
              <th className='text-left py-3 px-4 font-medium text-slate-300'>
                Title
              </th>
              <th className='text-left py-3 px-4 font-medium text-slate-300'>
                Type
              </th>
              <th className='text-left py-3 px-4 font-medium text-slate-300'>
                Severity
              </th>
              <th className='text-left py-3 px-4 font-medium text-slate-300'>
                Date
              </th>
              <th className='text-left py-3 px-4 font-medium text-slate-300'>
                Status
              </th>
              <th className='text-left py-3 px-4 font-medium text-slate-300'>
                Findings
              </th>
              <th className='text-left py-3 px-4 font-medium text-slate-300'>
                Analyst
              </th>
              <th className='text-left py-3 px-4 font-medium text-slate-300'>
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredReports.map((report) => (
              <tr
                key={report.id}
                className='border-b border-slate-700 hover:bg-slate-750 transition-colors'
              >
                <td className='py-3 px-4 font-mono text-slate-300'>
                  {report.id}
                </td>
                <td className='py-3 px-4 text-white'>{report.title}</td>
                <td className='py-3 px-4'>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      typeColors[report.type]
                    }`}
                  >
                    {report.type}
                  </span>
                </td>
                <td
                  className={`py-3 px-4 font-medium ${
                    severityColors[report.severity]
                  }`}
                >
                  {report.severity}
                </td>
                <td className='py-3 px-4 text-slate-400'>
                  {new Date(report.date).toLocaleDateString()}
                </td>
                <td className='py-3 px-4'>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      statusColors[report.status]
                    }`}
                  >
                    {report.status}
                  </span>
                </td>
                <td className='py-3 px-4 text-white'>{report.findings}</td>
                <td className='py-3 px-4 text-slate-400'>{report.analyst}</td>
                <td className='py-3 px-4'>
                  <div className='flex items-center space-x-2'>
                    <button className='p-1 text-slate-400 hover:text-white transition-colors'>
                      <Eye className='h-4 w-4' />
                    </button>
                    <button className='p-1 text-slate-400 hover:text-white transition-colors'>
                      <Download className='h-4 w-4' />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredReports.length === 0 && (
        <div className='text-center py-8 text-slate-400'>
          No reports found matching your criteria.
        </div>
      )}
    </div>
  );
}
