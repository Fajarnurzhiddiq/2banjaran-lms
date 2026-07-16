"use client";
import { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle, AlertTriangle, XCircle, Info, X } from 'lucide-react';

const AlertContext = createContext({});

const ICONS = {
  success: CheckCircle,
  warning: AlertTriangle,
  error: XCircle,
  info: Info,
};

const COLORS = {
  success: { bg: 'bg-green-50', border: 'border-green-200', icon: 'text-green-500', title: 'text-green-800' },
  warning: { bg: 'bg-orange-50', border: 'border-orange-200', icon: 'text-orange-500', title: 'text-orange-800' },
  error: { bg: 'bg-red-50', border: 'border-red-200', icon: 'text-red-500', title: 'text-red-800' },
  info: { bg: 'bg-blue-50', border: 'border-blue-200', icon: 'text-blue-500', title: 'text-blue-800' },
};

export function AlertProvider({ children }) {
  // Toast notifications
  const [toasts, setToasts] = useState([]);
  // Confirm dialog
  const [confirmState, setConfirmState] = useState(null);

  // Show toast notification
  const showAlert = useCallback((message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // Show confirm dialog (returns a Promise<boolean>)
  const showConfirm = useCallback((message, title = 'Konfirmasi', confirmText = 'Ya, Lanjutkan') => {
    return new Promise((resolve) => {
      setConfirmState({ message, title, confirmText, resolve });
    });
  }, []);

  const handleConfirm = (result) => {
    confirmState?.resolve(result);
    setConfirmState(null);
  };

  return (
    <AlertContext.Provider value={{ showAlert, showConfirm }}>
      {children}

      {/* Toast Container */}
      <div className="fixed top-6 right-6 z-[100] space-y-3 pointer-events-none">
        {toasts.map((toast) => {
          const Icon = ICONS[toast.type] || ICONS.info;
          const color = COLORS[toast.type] || COLORS.info;
          return (
            <div
              key={toast.id}
              className={`pointer-events-auto flex items-start gap-3 px-5 py-4 rounded-2xl border shadow-lg ${color.bg} ${color.border} animate-slide-in min-w-[320px] max-w-[420px]`}
            >
              <Icon className={`w-5 h-5 mt-0.5 shrink-0 ${color.icon}`} />
              <p className={`text-sm font-medium flex-1 ${color.title}`}>{toast.message}</p>
              <button onClick={() => dismissToast(toast.id)} className="shrink-0 p-0.5 hover:bg-white/60 rounded-lg transition-colors">
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Confirm Dialog */}
      {confirmState && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[110] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-scale-in">
            <div className="p-6 text-center">
              <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-7 h-7 text-red-500" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">{confirmState.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{confirmState.message}</p>
            </div>
            <div className="flex border-t border-slate-100">
              <button
                onClick={() => handleConfirm(false)}
                className="flex-1 py-3.5 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors border-r border-slate-100"
              >
                Batal
              </button>
              <button
                onClick={() => handleConfirm(true)}
                className="flex-1 py-3.5 text-sm font-bold text-red-600 hover:bg-red-50 transition-colors"
              >
                {confirmState.confirmText}
              </button>
            </div>
          </div>
        </div>
      )}
    </AlertContext.Provider>
  );
}

export const useAlert = () => useContext(AlertContext);
