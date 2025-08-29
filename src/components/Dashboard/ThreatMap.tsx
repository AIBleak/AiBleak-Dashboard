import React, { useState, useEffect } from "react";
import { MapPin, AlertCircle } from "lucide-react";

type Severity = keyof typeof severityColors;

type Threat = {
  id: number;
  location: string;
  type: string;
  severity: Severity;
  lat: number;
  lng: number;
};

const threats: Threat[] = [
  {
    id: 1,
    location: "New York, NY",
    type: "DDoS Attack",
    severity: "high",
    lat: 40.7128,
    lng: -74.006,
  },
  {
    id: 2,
    location: "San Francisco, CA",
    type: "Malware Detection",
    severity: "critical",
    lat: 37.7749,
    lng: -122.4194,
  },
  {
    id: 3,
    location: "Chicago, IL",
    type: "Phishing Attempt",
    severity: "medium",
    lat: 41.8781,
    lng: -87.6298,
  },
  {
    id: 4,
    location: "Miami, FL",
    type: "SQL Injection",
    severity: "high",
    lat: 25.7617,
    lng: -80.1918,
  },
  {
    id: 5,
    location: "Seattle, WA",
    type: "Brute Force Attack",
    severity: "medium",
    lat: 47.6062,
    lng: -122.3321,
  },
];

const severityColors = {
  critical: "text-primary-end bg-primary-start/20 border-primary-start/20",
  high: "text-orange-400 bg-orange-900/20 border-orange-500/20",
  medium: "text-yellow-400 bg-yellow-900/20 border-yellow-500/20",
  low: "text-green-400 bg-green-900/20 border-green-500/20",
};

export default function ThreatMap() {
  const [activeThreats, setActiveThreats] = useState(threats);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveThreats((prev) =>
        prev.map((threat) => ({
          ...threat,
          severity:
            Math.random() > 0.8
              ? (["critical", "high", "medium", "low"][
                  Math.floor(Math.random() * 4)
                ] as keyof typeof severityColors)
              : threat.severity,
        }))
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className='bg-slate-800 border border-slate-700 rounded-lg p-6'>
      <div className='flex items-center justify-between mb-6'>
        <h3 className='text-lg font-semibold text-white'>Global Threat Map</h3>
        <div className='flex items-center space-x-2'>
          <div className='w-2 h-2 bg-red-400 rounded-full animate-pulse'></div>
          <span className='text-sm text-slate-400'>Live Updates</span>
        </div>
      </div>

      <div className='space-y-4'>
        {activeThreats.map((threat) => (
          <div
            key={threat.id}
            className={`p-4 rounded-lg border ${
              severityColors[threat.severity]
            } transition-all duration-300`}
          >
            <div className='flex items-center justify-between'>
              <div className='flex items-center space-x-3'>
                <MapPin className='h-5 w-5 text-slate-400' />
                <div>
                  <p className='font-medium text-white'>{threat.location}</p>
                  <p className='text-sm text-slate-400'>{threat.type}</p>
                </div>
              </div>
              <div className='flex items-center space-x-2'>
                <AlertCircle className='h-4 w-4' />
                <span className='text-sm font-medium capitalize'>
                  {threat.severity}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className='mt-6 pt-4 border-t border-slate-700'>
        <div className='flex items-center justify-between text-sm'>
          <span className='text-slate-400'>Total Active Threats</span>
          <span className='text-white font-semibold'>
            {activeThreats.length}
          </span>
        </div>
      </div>
    </div>
  );
}
