import React, { useState, useEffect } from 'react';
import { Wifi, Server, Shield, AlertTriangle } from 'lucide-react';

interface AttackNode {
  id: string;
  type: 'source' | 'target' | 'compromised';
  x: number;
  y: number;
  label: string;
  status: 'safe' | 'attacking' | 'compromised';
}

const initialNodes: AttackNode[] = [
  { id: '1', type: 'source', x: 10, y: 50, label: 'Attacker', status: 'attacking' },
  { id: '2', type: 'target', x: 30, y: 20, label: 'Web Server', status: 'safe' },
  { id: '3', type: 'target', x: 50, y: 40, label: 'Database', status: 'safe' },
  { id: '4', type: 'target', x: 70, y: 60, label: 'API Gateway', status: 'safe' },
  { id: '5', type: 'target', x: 90, y: 30, label: 'User System', status: 'safe' },
];

export default function AttackVisualizer() {
  const [nodes, setNodes] = useState<AttackNode[]>(initialNodes);
  const [activeConnections, setActiveConnections] = useState<string[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setNodes(prev => prev.map(node => {
        if (node.type === 'target' && Math.random() > 0.8) {
          const newStatus = node.status === 'safe' ? 'compromised' : 'safe';
          return { ...node, status: newStatus };
        }
        return node;
      }));

      // Simulate active connections
      setActiveConnections(prev => {
        const connections = ['1-2', '1-3', '2-3', '3-4', '4-5'];
        return connections.filter(() => Math.random() > 0.7);
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getNodeIcon = (node: AttackNode) => {
    switch (node.type) {
      case 'source':
        return <Wifi className="h-6 w-6" />;
      case 'target':
        return node.status === 'compromised' ? 
          <AlertTriangle className="h-6 w-6" /> : 
          <Server className="h-6 w-6" />;
      default:
        return <Shield className="h-6 w-6" />;
    }
  };

  const getNodeColor = (node: AttackNode) => {
    if (node.type === 'source') return 'text-red-400 bg-red-900/30';
    switch (node.status) {
      case 'safe':
        return 'text-green-400 bg-green-900/30';
      case 'compromised':
        return 'text-red-400 bg-red-900/30';
      case 'attacking':
        return 'text-orange-400 bg-orange-900/30';
      default:
        return 'text-slate-400 bg-slate-700/30';
    }
  };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Real-Time Attack Visualizer</h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-slate-400">Live Simulation</span>
        </div>
      </div>

      <div className="relative h-96 bg-slate-900 rounded-lg overflow-hidden">
        <svg className="absolute inset-0 w-full h-full">
          {/* Connection lines */}
          {activeConnections.map((connection, index) => {
            const [from, to] = connection.split('-');
            const fromNode = nodes.find(n => n.id === from);
            const toNode = nodes.find(n => n.id === to);
            
            if (!fromNode || !toNode) return null;
            
            return (
              <line
                key={connection}
                x1={`${fromNode.x}%`}
                y1={`${fromNode.y}%`}
                x2={`${toNode.x}%`}
                y2={`${toNode.y}%`}
                stroke="#ef4444"
                strokeWidth="2"
                strokeDasharray="5,5"
                className="animate-pulse"
              />
            );
          })}
        </svg>

        {/* Network nodes */}
        {nodes.map((node) => (
          <div
            key={node.id}
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 p-3 rounded-full border-2 transition-all duration-300 ${getNodeColor(node)} hover:scale-110 cursor-pointer`}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            title={`${node.label} - ${node.status}`}
          >
            {getNodeIcon(node)}
          </div>
        ))}

        {/* Attack indicators */}
        <div className="absolute top-4 right-4 space-y-2">
          <div className="flex items-center space-x-2 text-sm">
            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
            <span className="text-slate-300">Safe</span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
            <span className="text-slate-300">Compromised</span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <div className="w-3 h-3 bg-orange-400 rounded-full"></div>
            <span className="text-slate-300">Attacking</span>
          </div>
        </div>
      </div>
    </div>
  );
}