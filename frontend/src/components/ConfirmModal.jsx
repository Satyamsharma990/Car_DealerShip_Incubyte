import { useState, useEffect } from 'react';

export default function ConfirmModal({ title, message, confirmLabel = 'Delete', onConfirm, onClose, variant = 'danger' }) {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await onConfirm();
    } finally {
      setLoading(false);
    }
  };

  const isDanger = variant === 'danger';
  const buttonClass = isDanger 
    ? 'bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white'
    : 'bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white';

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 w-full max-w-sm flex flex-col items-center text-center">
        <div className={`text-4xl mb-4 ${isDanger ? 'text-rose-500' : 'text-amber-500'}`}>
          ⚠️
        </div>
        <h2 className="text-xl font-bold text-white mb-2">{title}</h2>
        <p className="text-gray-400 mb-6 text-sm">{message}</p>
        
        <div className="flex w-full gap-3">
          <button
            onClick={onClose}
            className="flex-1 bg-white/[0.05] hover:bg-white/[0.1] text-white rounded-xl py-3 font-semibold transition-all border border-white/[0.08]"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={loading}
            className={`flex-1 rounded-xl py-3 font-semibold transition-all disabled:opacity-50 ${buttonClass}`}
          >
            {loading ? 'Loading...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
