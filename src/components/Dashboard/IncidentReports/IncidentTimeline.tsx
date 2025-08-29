import React, { useState } from "react";
import { Clock, AlertTriangle, CheckCircle, XCircle, Eye } from "lucide-react";

interface Incident {
  id: string;
  title: string;
  severity: "critical" | "high" | "medium" | "low";
  status: "active" | "resolved" | "investigating";
  timestamp: string;
  description: string;
  affectedSystems: string[];
  responseTime: string;
}

const incidents: Incident[] = [
  {
    id: "1",
    title: "Advanced Persistent Threat Detected",
    severity: "critical",
    status: "investigating",
    timestamp: "2024-01-15 14:30:00",
    description:
      "Sophisticated malware detected in network infrastructure with lateral movement capabilities",
    affectedSystems: ["Web Server 01", "Database Cluster", "API Gateway"],
    responseTime: "2 minutes",
  },
  {
    id: "2",
    title: "SQL Injection Attack Blocked",
    severity: "high",
    status: "resolved",
    timestamp: "2024-01-15 12:15:00",
    description:
      "Automated defense systems successfully blocked SQL injection attempt on user authentication",
    affectedSystems: ["User Auth System"],
    responseTime: "30 seconds",
  },
  {
    id: "3",
    title: "Unusual Network Traffic Pattern",
    severity: "medium",
    status: "resolved",
    timestamp: "2024-01-15 09:45:00",
    description:
      "Anomalous traffic patterns detected and analyzed, determined to be legitimate load testing",
    affectedSystems: ["Load Balancer", "Web Servers"],
    responseTime: "15 minutes",
  },
  {
    id: "4",
    title: "Failed Login Attempts Spike",
    severity: "low",
    status: "resolved",
    timestamp: "2024-01-14 16:20:00",
    description:
      "Increased failed login attempts detected, rate limiting applied successfully",
    affectedSystems: ["Admin Panel"],
    responseTime: "5 minutes",
  },
];

const severityColors = {
  critical: "border-primary-start bg-primary-start/20",
  high: "border-orange-500 bg-orange-900/20",
  medium: "border-yellow-500 bg-yellow-900/20",
  low: "border-green-500 bg-green-900/20",
};

const statusColors = {
  active: "text-red-400 bg-red-900/20",
  investigating: "text-orange-400 bg-orange-900/20",
  resolved: "text-green-400 bg-green-900/20",
};

const statusIcons = {
  active: XCircle,
  investigating: AlertTriangle,
  resolved: CheckCircle,
};

export default function IncidentTimeline() {
  const [expandedIncident, setExpandedIncident] = useState<string | null>(null);

  const toggleExpanded = (incidentId: string) => {
    setExpandedIncident(expandedIncident === incidentId ? null : incidentId);
  };

  return (
    <div className='bg-slate-800 border border-slate-700 rounded-lg p-6'>
      <div className='flex items-center justify-between mb-6'>
        <h3 className='text-lg font-semibold text-white'>Incident Timeline</h3>
        <div className='flex items-center space-x-2'>
          <Clock className='h-4 w-4 text-slate-400' />
          <span className='text-sm text-slate-400'>Chronological View</span>
        </div>
      </div>

      <div className='space-y-4'>
        {incidents.map((incident, index) => {
          const StatusIcon = statusIcons[incident.status];
          const isExpanded = expandedIncident === incident.id;

          return (
            <div
              key={incident.id}
              className={`border-l-4 ${
                severityColors[incident.severity]
              } rounded-lg p-4 transition-all duration-300`}
            >
              <div className='flex items-start justify-between'>
                <div className='flex items-start space-x-4 flex-1'>
                  <div className='flex flex-col items-center'>
                    <StatusIcon className='h-6 w-6 text-slate-400' />
                    {index < incidents.length - 1 && (
                      <div className='w-px h-8 bg-slate-600 mt-2'></div>
                    )}
                  </div>

                  <div className='flex-1'>
                    <div className='flex items-center space-x-3 mb-2'>
                      <h4 className='font-medium text-white'>
                        {incident.title}
                      </h4>
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          statusColors[incident.status]
                        }`}
                      >
                        {incident.status}
                      </span>
                    </div>

                    <p className='text-sm text-slate-400 mb-2'>
                      {incident.description}
                    </p>

                    <div className='flex items-center space-x-4 text-xs text-slate-500'>
                      <span>
                        {new Date(incident.timestamp).toLocaleString()}
                      </span>
                      <span>Response: {incident.responseTime}</span>
                      <span>Severity: {incident.severity}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => toggleExpanded(incident.id)}
                  className='p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors'
                >
                  <Eye className='h-4 w-4' />
                </button>
              </div>

              {isExpanded && (
                <div className='mt-4 pt-4 border-t border-slate-700 ml-10'>
                  <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                    <div>
                      <h5 className='font-medium text-white mb-2'>
                        Affected Systems
                      </h5>
                      <ul className='space-y-1'>
                        {incident.affectedSystems.map((system, idx) => (
                          <li key={idx} className='text-sm text-slate-400'>
                            • {system}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h5 className='font-medium text-white mb-2'>
                        Response Details
                      </h5>
                      <div className='text-sm text-slate-400 space-y-1'>
                        <p>Detection Time: {incident.responseTime}</p>
                        <p>Status: {incident.status}</p>
                        <p>Priority: {incident.severity}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
