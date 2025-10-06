import React from 'react';

export type View = 'dashboard' | 'resources' | 'optimization' | 'billing' | 'security' | 'settings' | 'landing' | 'login' | 'signup' | 'pricing';

export interface User {
  name: string;
  email: string;
  avatarUrl: string;
}

export type IconName = 'DollarSignIcon' | 'CpuIcon' | 'MemoryStickIcon' | 'ServerIcon';

export interface Metric {
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
  icon: IconName;
}

export interface CostDataPoint {
    name: string;
    cost: number;
}

export interface UsageDataPoint {
    name: string;
    'CPU %': number;
    'Memory %': number;
}

export interface Notification {
  id: number;
  type: 'info' | 'warning' | 'critical';
  message: string;
  timestamp: string;
}

export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}

export interface CloudResource {
  id: string;
  name: string;
  type: string;
  provider: 'AWS' | 'Azure' | 'GCP';
  region: string;
  status: 'running' | 'stopped' | 'terminated' | 'available';
  costPerMonth: number;
  tags?: { [key: string]: string };
  createdAt: string;
}

export interface CostRecommendation {
  id: number;
  provider: 'AWS' | 'Azure' | 'GCP';
  resource: string;
  recommendation: string;
  potentialSavings: number;
}

export interface Invoice {
    id: string;
    date: string;
    amount: number;
    status: 'Paid' | 'Pending' | 'Overdue';
}

export interface SecurityEvent {
    id: number;
    severity: 'Low' | 'Medium' | 'High' | 'Critical';
    description: string;
    timestamp: string;
}

export interface ComplianceStatus {
    id: string;
    standard: string;
    status: 'Compliant' | 'Non-Compliant' | 'In-Progress';
    lastChecked: string;
}

// Defines the entire structure of our "database"
export interface AppDB {
    user: User;
    metrics: Metric[];
    costData: CostDataPoint[];
    usageData: UsageDataPoint[];
    notifications: Notification[];
    costRecommendations: CostRecommendation[];
    resources: CloudResource[];
    invoices: Invoice[];
    securityEvents: SecurityEvent[];
    complianceStatuses: ComplianceStatus[];
}