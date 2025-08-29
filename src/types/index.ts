export interface User {
  id: string;
  email: string;
  created_at: string;
}

export interface ThreatMetric {
  id: string;
  name: string;
  value: number;
  status: 'critical' | 'high' | 'medium' | 'low';
  trend: 'up' | 'down' | 'stable';
}

export interface SimulationResult {
  id: string;
  name: string;
  status: 'running' | 'completed' | 'failed';
  vulnerabilities: number;
  risk_score: number;
  started_at: string;
  completed_at?: string;
}

export interface VulnerabilityReport {
  id: string;
  title: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  category: string;
  description: string;
  affected_systems: number;
}