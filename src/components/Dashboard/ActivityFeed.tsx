import React from 'react';
import { Clock, User, Shield, AlertTriangle, CheckCircle } from 'lucide-react';

const activities = [
  {
    id: 1,
    type: 'simulation',
    title: 'AI Adversarial Simulation Completed',
    description: 'Advanced Persistent Threat simulation finished with 12 vulnerabilities found',
    timestamp: '2 minutes ago',
    icon: Shield,
    iconColor: 'text-blue-400',
  },
  {
    id: 2,
    type: 'threat',
    title: 'Critical Threat Detected',
    description: 'SQL injection attempt blocked on admin.aibleak.com',
    timestamp: '15 minutes ago',
    icon: AlertTriangle,
    iconColor: 'text-red-400',
  },
  {
    id: 3,
    type: 'user',
    title: 'Security Analyst Login',
    description: 'sarah.chen@aibleak.com accessed the dashboard',
    timestamp: '1 hour ago',
    icon: User,
    iconColor: 'text-green-400',
  },
  {
    id: 4,
    type: 'resolution',
    title: 'Vulnerability Patched',
    description: 'SSL certificate updated for api.aibleak.com',
    timestamp: '3 hours ago',
    icon: CheckCircle,
    iconColor: 'text-green-400',
  },
  {
    id: 5,
    type: 'simulation',
    title: 'Phishing Campaign Started',
    description: 'Social engineering simulation targeting 50 employees',
    timestamp: '4 hours ago',
    icon: Shield,
    iconColor: 'text-orange-400',
  },
];

export default function ActivityFeed() {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Activity Feed</h3>
        <div className="flex items-center space-x-2">
          <Clock className="h-4 w-4 text-slate-400" />
          <span className="text-sm text-slate-400">Real-time</span>
        </div>
      </div>

      <div className="space-y-4">
        {activities.map((activity, index) => {
          const Icon = activity.icon;
          return (
            <div key={activity.id} className="flex items-start space-x-4">
              <div className={`p-2 rounded-full bg-slate-700 ${activity.iconColor}`}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-white truncate">
                    {activity.title}
                  </p>
                  <p className="text-xs text-slate-500 whitespace-nowrap ml-2">
                    {activity.timestamp}
                  </p>
                </div>
                <p className="text-sm text-slate-400 mt-1">
                  {activity.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-slate-700">
        <button className="w-full text-sm text-red-400 hover:text-red-300 transition-colors">
          View All Activities
        </button>
      </div>
    </div>
  );
}