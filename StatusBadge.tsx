import React from 'react';
import { SeverityLevel, ReportStatus } from '../../types';
import { AlertTriangle, AlertCircle, ShieldAlert, CheckCircle, Clock, Users, Wrench } from 'lucide-react';

interface SeverityBadgeProps {
  severity: SeverityLevel;
  className?: string;
}

export const SeverityBadge: React.FC<SeverityBadgeProps> = ({ severity, className = '' }) => {
  switch (severity) {
    case 'CRITICAL':
      return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-mono font-bold bg-rose-500/15 text-rose-400 border border-rose-500/30 shadow-[0_0_12px_rgba(244,63,94,0.25)] animate-pulse ${className}`}>
          <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
          CRITICAL HAZARD
        </span>
      );
    case 'HIGH':
      return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-mono font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30 ${className}`}>
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
          HIGH SEVERITY
        </span>
      );
    case 'MODERATE':
      return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-mono font-medium bg-yellow-500/15 text-yellow-300 border border-yellow-500/30 ${className}`}>
          <AlertCircle className="w-3.5 h-3.5 text-yellow-400" />
          MODERATE RISK
        </span>
      );
    case 'LOW':
    default:
      return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-mono font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 ${className}`}>
          <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
          LOW RISK
        </span>
      );
  }
};

interface StatusBadgeProps {
  status: ReportStatus;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '' }) => {
  switch (status) {
    case 'RECEIVED':
      return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-mono font-medium bg-blue-500/15 text-blue-300 border border-blue-500/30 ${className}`}>
          <Clock className="w-3 h-3 text-blue-400" />
          RECEIVED
        </span>
      );
    case 'VERIFYING':
      return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-mono font-medium bg-purple-500/15 text-purple-300 border border-purple-500/30 animate-pulse ${className}`}>
          <Clock className="w-3 h-3 text-purple-400" />
          VERIFYING
        </span>
      );
    case 'ASSIGNED':
      return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-mono font-medium bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 ${className}`}>
          <Users className="w-3 h-3 text-cyan-400" />
          ASSIGNED
        </span>
      );
    case 'IN PROGRESS':
      return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-mono font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30 shadow-[0_0_10px_rgba(245,158,11,0.2)] ${className}`}>
          <Wrench className="w-3 h-3 text-amber-400 animate-spin" />
          IN PROGRESS
        </span>
      );
    case 'RESOLVED':
      return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.3)] ${className}`}>
          <CheckCircle className="w-3 h-3 text-emerald-400" />
          RESOLVED & RESTORED
        </span>
      );
    default:
      return null;
  }
};
