import React, { createContext, useContext, useState, useCallback, useRef } from 'react';

const ToastContext = createContext(null);

let toastIdCounter = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'info') => {
    const id = ++toastIdCounter;
    setToasts((prev) => [...prev, { id, message, type }]);

    // Auto-dismiss after 3 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-3 pointer-events-none">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onRemove={removeToast} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function ToastItem({ toast, onRemove }) {
  const [isLeaving, setIsLeaving] = useState(false);
  
  const getIcon = (type) => {
    switch(type) {
      case 'success': return '✅';
      case 'error': return '❌';
      case 'warning': return '⚠️';
      case 'info':
      default: return 'ℹ️';
    }
  };

  const getColorClass = (type) => {
    switch(type) {
      case 'success': return 'border-green-500/50 bg-green-500/10 text-green-200';
      case 'error': return 'border-red-500/50 bg-red-500/10 text-red-200';
      case 'warning': return 'border-yellow-500/50 bg-yellow-500/10 text-yellow-200';
      case 'info':
      default: return 'border-blue-500/50 bg-blue-500/10 text-blue-200';
    }
  };

  const handleClose = () => {
    setIsLeaving(true);
    setTimeout(() => onRemove(toast.id), 300); // match animation duration
  };

  return (
    <div
      className={`glass pointer-events-auto flex items-center p-4 rounded-xl shadow-lg border w-72 max-w-full ${getColorClass(toast.type)} ${isLeaving ? 'animate-slideOutRight' : 'animate-slideInRight'}`}
    >
      <span className="mr-3 text-xl">{getIcon(toast.type)}</span>
      <p className="flex-1 text-sm font-medium">{toast.message}</p>
      <button 
        onClick={handleClose}
        className="ml-4 opacity-70 hover:opacity-100 transition-opacity"
      >
        ✕
      </button>
    </div>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
