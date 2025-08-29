import React, { useState } from 'react';
import { Play, Pause, Square, Settings, Zap } from 'lucide-react';

const attackVectors = [
  { id: 'ddos', name: 'DDoS Attack', description: 'Distributed denial of service simulation' },
  { id: 'phishing', name: 'Phishing Campaign', description: 'Social engineering attack simulation' },
  { id: 'malware', name: 'Malware Injection', description: 'Advanced persistent threat simulation' },
  { id: 'sql', name: 'SQL Injection', description: 'Database vulnerability testing' },
  { id: 'mitm', name: 'Man-in-the-Middle', description: 'Network interception simulation' },
];

export default function SimulationControl() {
  const [selectedVector, setSelectedVector] = useState(attackVectors[0]);
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleStart = () => {
    setIsRunning(true);
    // Simulate progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsRunning(false);
          return 100;
        }
        return prev + Math.random() * 10;
      });
    }, 1000);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleStop = () => {
    setIsRunning(false);
    setProgress(0);
  };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Simulation Control Panel</h3>
        <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
          <Settings className="h-5 w-5" />
        </button>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-3">
            Select Attack Vector
          </label>
          <div className="grid grid-cols-1 gap-3">
            {attackVectors.map((vector) => (
              <div
                key={vector.id}
                onClick={() => setSelectedVector(vector)}
                className={`p-4 rounded-lg cursor-pointer transition-all ${
                  selectedVector.id === vector.id
                    ? 'border-2 border-primary-start bg-primary-start/20'
                    : 'border border-slate-600 hover:border-slate-500'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Zap className="h-5 w-5 text-red-400" />
                  <div>
                    <h4 className="font-medium text-white">{vector.name}</h4>
                    <p className="text-sm text-slate-400">{vector.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {isRunning && (
          <div>
            <div className="flex justify-between text-sm text-slate-400 mb-2">
              <span>Simulation Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-3">
              <div
                className="bg-primary-gradient h-3 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}

        <div className="flex items-center space-x-4">
          {!isRunning ? (
            <button
              onClick={handleStart}
              className="flex items-center space-x-2 px-6 py-3 bg-primary-gradient hover:opacity-90 text-white rounded-lg transition-all"
            >
              <Play className="h-4 w-4" />
              <span>Start Simulation</span>
            </button>
          ) : (
            <button
              onClick={handlePause}
              className="flex items-center space-x-2 px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors"
            >
              <Pause className="h-4 w-4" />
              <span>Pause</span>
            </button>
          )}
          
          <button
            onClick={handleStop}
            className="flex items-center space-x-2 px-6 py-3 border border-slate-600 text-slate-300 hover:text-white hover:border-slate-500 rounded-lg transition-colors"
          >
            <Square className="h-4 w-4" />
            <span>Stop</span>
          </button>
        </div>
      </div>
    </div>
  );
}