import { useState, useEffect } from 'react';
import API from '../api/axios';

export default function PurchaseModal({ vehicle, onClose, onSuccess }) {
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
      await API.post(`/vehicles/${vehicle._id}/purchase`);
      onSuccess();
    } catch (err) {
      console.error(err);
      // We will let the parent handle the toast error if needed, 
      // but onSuccess just handles success for now, or we can pass err.
      onSuccess(err);
    } finally {
      setLoading(false);
    }
  };

  if (!vehicle) return null;

  const categoryBadge = {
    SUV: 'bg-blue-500/20 text-blue-400',
    Sedan: 'bg-emerald-500/20 text-emerald-400',
    Truck: 'bg-amber-500/20 text-amber-400',
    Hatchback: 'bg-purple-500/20 text-purple-400'
  }[vehicle.category] || 'bg-gray-500/20 text-gray-400';

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 w-full max-w-sm flex flex-col items-center">
        <div className="text-4xl mb-4">🚗</div>
        <h2 className="text-xl font-bold text-white text-center mb-1">{vehicle.make} {vehicle.model}</h2>
        <span className={`px-2 py-1 rounded-md text-xs font-semibold mb-4 ${categoryBadge}`}>
          {vehicle.category}
        </span>
        
        <div className="w-full bg-black/20 rounded-xl p-4 mb-6 border border-white/5">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-400 text-sm">Price</span>
            <span className="text-2xl font-bold text-white">${vehicle.price.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-400">Stock Remaining</span>
            <span className="text-white">{vehicle.quantity}</span>
          </div>
        </div>

        <div className="flex flex-col gap-3 w-full">
          <button
            onClick={handleConfirm}
            disabled={loading}
            className="w-full bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white rounded-xl py-3 font-semibold transition-all disabled:opacity-50"
          >
            {loading ? 'Processing...' : 'Confirm Purchase'}
          </button>
          <button
            onClick={onClose}
            className="w-full bg-white/[0.05] hover:bg-white/[0.1] text-white rounded-xl py-3 font-semibold transition-all border border-white/[0.08]"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
