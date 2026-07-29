import { useState } from 'react';

export default function VehicleForm({ vehicle, onSubmit, onClose }) {
  const [form, setForm] = useState({
    make: vehicle?.make || '',
    model: vehicle?.model || '',
    category: vehicle?.category || '',
    price: vehicle?.price || '',
    quantity: vehicle?.quantity ?? '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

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
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-800 border border-gray-700 rounded-lg shadow p-6 w-full max-w-md">
        <h2 className="text-xl font-bold text-white mb-4">
          {vehicle ? 'Edit Vehicle' : 'Add Vehicle'}
        </h2>
        {error && (
          <p className="bg-red-900/50 text-red-400 p-3 rounded-lg mb-4 text-sm">{error}</p>
        )}
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Make</label>
            <input name="make" value={form.make} onChange={handleChange} required className="w-full bg-gray-700 border border-gray-600 text-white placeholder-gray-500 rounded-lg px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Model</label>
            <input name="model" value={form.model} onChange={handleChange} required className="w-full bg-gray-700 border border-gray-600 text-white placeholder-gray-500 rounded-lg px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Category</label>
            <input name="category" value={form.category} onChange={handleChange} required className="w-full bg-gray-700 border border-gray-600 text-white placeholder-gray-500 rounded-lg px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Price</label>
            <input name="price" type="number" min="0" value={form.price} onChange={handleChange} required className="w-full bg-gray-700 border border-gray-600 text-white placeholder-gray-500 rounded-lg px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Quantity</label>
            <input name="quantity" type="number" min="0" value={form.quantity} onChange={handleChange} required className="w-full bg-gray-700 border border-gray-600 text-white placeholder-gray-500 rounded-lg px-3 py-2" />
          </div>
          <div className="flex gap-3 mt-2">
            <button type="submit" disabled={loading} className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg disabled:opacity-50">
              {loading ? 'Saving...' : vehicle ? 'Update' : 'Add'}
            </button>
            <button type="button" onClick={onClose} className="flex-1 bg-gray-700 hover:bg-gray-600 text-gray-300 py-2 rounded-lg">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
