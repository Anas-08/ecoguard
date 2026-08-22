import React from 'react';
import { useEcoStore } from '../../store/useEcoStore';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useEcoStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-20 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const getIcon = () => {
          switch (toast.type) {
            case 'success':
              return <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />;
            case 'warning':
              return <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />;
            case 'error':
              return <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />;
            case 'info':
            default:
              return <Info className="w-5 h-5 text-cyan-400 shrink-0" />;
          }
        };

        const getBorder = () => {
          switch (toast.type) {
            case 'success':
              return 'border-emerald-500/40 bg-slate-950/90 shadow-[0_0_20px_rgba(16,185,129,0.2)]';
            case 'warning':
              return 'border-amber-500/40 bg-slate-950/90 shadow-[0_0_20px_rgba(245,158,11,0.2)]';
            case 'error':
              return 'border-rose-500/40 bg-slate-950/90 shadow-[0_0_20px_rgba(244,63,94,0.2)]';
            case 'info':
            default:
              return 'border-cyan-500/40 bg-slate-950/90 shadow-[0_0_20px_rgba(6,182,212,0.2)]';
          }
        };

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto p-4 rounded-xl border backdrop-blur-xl flex items-start gap-3 transition-all animate-in slide-in-from-top-2 duration-300 ${getBorder()}`}
          >
            {getIcon()}
            <div className="flex-1">
              <h5 className="text-xs font-bold text-white font-mono">{toast.title}</h5>
              <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-white p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
