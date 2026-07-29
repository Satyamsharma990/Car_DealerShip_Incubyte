import { useState, useEffect } from 'react';
import API from '../api/axios';

export default function RestockModal({ vehicle, onClose, onSuccess }) {
  const [qty, setQty] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!qty || isNaN(qty) || Number(qty) < 1) return;
    setLoading(true);
    try {
      await API.post(`/vehicles/${vehicle._id}/restock`, { quantity: Number(qty) });
      onSuccess();
    } catch (err) {
      console.error(err);
      onSuccess(err);
    } finally {
      setLoading(false);
    }
  };

  if (!vehicle) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 w-full max-w-sm">
        <h2 className="text-xl font-bold text-white mb-1">Restock Vehicle</h2>
        <p className="text-gray-400 mb-4 text-sm">{vehicle.make} {vehicle.model}</p>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Quantity</label>
            <input
              type="number"
              min="1"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              placeholder="Enter quantity..."
              className="w-full bg-white/[0.05] border border-white/[0.1] text-white placeholder-gray-500 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-500/50 transition-all"
              required
            />
          </div>
          
          <div className="flex gap-3 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-white/[0.05] hover:bg-white/[0.1] text-white rounded-xl py-3 font-semibold transition-all border border-white/[0.08]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !qty || Number(qty) < 1}
              className="flex-1 bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white rounded-xl py-3 font-semibold transition-all disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Restock'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
