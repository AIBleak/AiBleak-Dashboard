import React, { useState, useEffect } from 'react';
import { AlertTriangle, Clock, Filter, Search } from 'lucide-react';

interface ThreatLogEntry {
  id: string;
  timestamp: string;
  vulnerability: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  target: string;
  status: 'detected' | 'exploited' | 'mitigated';
  details: string;
}

const initialLogs: ThreatLogEntry[] = [
  {
    id: '1',
    timestamp: '2024-01-15 14:32:15',
    vulnerability: 'SQL Injection',
    severity: 'critical',
    target: 'user_auth.php',
    status: 'exploited',
    details: 'Successful injection in login form parameter'
  },
  {
    id: '2',
    timestamp: '2024-01-15 14:31:42',
    vulnerability: 'XSS Vulnerability',
    severity: 'high',
    target: 'comment_system.js',
    status: 'detected',
    details: 'Reflected XSS in user input field'
  },
  {
    id: '3',
    timestamp: '2024-01-15 14:30:18',
    vulnerability: 'Weak Authentication',
    severity: 'medium',
    target: 'admin_panel',
    status: 'mitigated',
    details: 'Brute force attempt blocked after 5 tries'
  },
];

const severityColors = {
  critical: 'text-red-400 bg-red-900/20',
  high: 'text-orange-400 bg-orange-900/20',
  medium: 'text-yellow-400 bg-yellow-900/20',
  low: 'text-green-400 bg-green-900/20',
};

const statusColors = {
  detected: 'text-blue-400 bg-blue-900/20',
  exploited: 'text-red-400 bg-red-900/20',
  mitigated: 'text-green-400 bg-green-900/20',
};

export default function ThreatLog() {
  const [logs, setLogs] = useState<ThreatLogEntry[]>(initialLogs);
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState<string>('all');

  useEffect(() => {
    // Simulate new log entries
    const interval = setInterval(() => {
      const newLog: ThreatLogEntry = {
        id: Date.now().toString(),
        timestamp: new Date().toLocaleString(),
        vulnerability: ['Buffer Overflow', 'CSRF Attack', 'Directory Traversal'][Math.floor(Math.random() * 3)],
        severity: (['critical', 'high', 'medium', 'low'] as const)[Math.floor(Math.random() * 4)],
        target: ['api_endpoint', 'file_upload', 'session_handler'][Math.floor(Math.random() * 3)],
        status: (['detected', 'exploited', 'mitigated'] as const)[Math.floor(Math.random() * 3)],
        details: 'Automated simulation detected vulnerability'
      };
      
      setLogs(prev => [newLog, ...prev.slice(0, 9)]);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.vulnerability.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.target.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity = severityFilter === 'all' || log.severity === severityFilter;
    return matchesSearch && matchesSeverity;
  });

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Threat Detection Log</h3>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search vulnerabilities..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {filteredLogs.map((log) => (
          <div
            key={log.id}
            className="border border-slate-700 rounded-lg p-4 hover:border-slate-600 transition-colors"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="h-5 w-5 text-red-400" />
                <div>
                  <h4 className="font-medium text-white">{log.vulnerability}</h4>
                  <p className="text-sm text-slate-400">Target: {log.target}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded text-xs font-medium ${severityColors[log.severity]}`}>
                  {log.severity}
                </span>
                <span className={`px-2 py-1 rounded text-xs font-medium ${statusColors[log.status]}`}>
                  {log.status}
                </span>
              </div>
            </div>
            
            <p className="text-sm text-slate-300 mb-2">{log.details}</p>
            
            <div className="flex items-center text-xs text-slate-500">
              <Clock className="h-3 w-3 mr-1" />
              <span>{log.timestamp}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}