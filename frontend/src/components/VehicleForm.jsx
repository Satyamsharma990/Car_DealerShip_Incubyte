import { useState, useEffect } from 'react';

export default function VehicleForm({ vehicle, onSubmit, onClose }) {
  const [form, setForm] = useState({
    make: vehicle?.make || '',
    model: vehicle?.model || '',
    category: vehicle?.category || 'SUV', // Default category
    price: vehicle?.price || '',
    quantity: vehicle?.quantity ?? '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await onSubmit({
        ...form,
        price: Number(form.price),
        quantity: Number(form.quantity),
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
      setLoading(false);
    }
  };

  const inputClass = "w-full bg-white/[0.05] border border-white/[0.1] text-white placeholder-gray-500 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-500/50 transition-all";

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 w-full max-w-md shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">
            {vehicle ? 'Edit Vehicle' : 'Add Vehicle'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-xl leading-none">&times;</button>
        </div>

        {error && (
          <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-3 rounded-xl mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-400 mb-1.5 ml-1">Make</label>
              <input name="make" value={form.make} onChange={handleChange} required placeholder="e.g. Toyota" className={inputClass} />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-400 mb-1.5 ml-1">Model</label>
              <input name="model" value={form.model} onChange={handleChange} required placeholder="e.g. Camry" className={inputClass} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1.5 ml-1">Category</label>
            <select name="category" value={form.category} onChange={handleChange} required className={`${inputClass} appearance-none`}>
              <option value="SUV" className="bg-gray-800 text-white">SUV</option>
              <option value="Sedan" className="bg-gray-800 text-white">Sedan</option>
              <option value="Truck" className="bg-gray-800 text-white">Truck</option>
              <option value="Hatchback" className="bg-gray-800 text-white">Hatchback</option>
              <option value="Convertible" className="bg-gray-800 text-white">Convertible</option>
              <option value="Van" className="bg-gray-800 text-white">Van</option>
              <option value="Other" className="bg-gray-800 text-white">Other</option>
            </select>
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-400 mb-1.5 ml-1">Price ($)</label>
              <input name="price" type="number" min="0" value={form.price} onChange={handleChange} required placeholder="0.00" className={inputClass} />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-400 mb-1.5 ml-1">Quantity</label>
              <input name="quantity" type="number" min="0" value={form.quantity} onChange={handleChange} required placeholder="0" className={inputClass} />
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-white/[0.05] hover:bg-white/[0.1] text-white py-3 rounded-xl font-semibold transition-all border border-white/[0.08]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white py-3 rounded-xl font-semibold transition-all shadow-lg shadow-rose-500/20 disabled:opacity-50"
            >
              {loading ? 'Saving...' : vehicle ? 'Save Changes' : 'Add Vehicle'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
