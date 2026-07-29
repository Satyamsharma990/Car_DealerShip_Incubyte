import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import VehicleTable from '../components/VehicleTable';
import VehicleForm from '../components/VehicleForm';

export default function Inventory() {
  const { user } = useAuth();
  const [vehicles, setVehicles] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);

  const fetchVehicles = async () => {
    try {
      setLoading(true);
      const res = await API.get('/vehicles');
      setVehicles(res.data.data);
      setError('');
    } catch (err) {
      setError('Failed to load vehicles');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const filtered = vehicles.filter((v) => {
    const term = search.toLowerCase();
    return (
      v.make.toLowerCase().includes(term) ||
      v.model.toLowerCase().includes(term)
    );
  });

  const handleAdd = () => {
    setEditingVehicle(null);
    setShowForm(true);
  };

  const handleEdit = (vehicle) => {
    setEditingVehicle(vehicle);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this vehicle?')) return;
    try {
      await API.delete(`/vehicles/${id}`);
      fetchVehicles();
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  const handlePurchase = async (id) => {
    try {
      await API.post(`/vehicles/${id}/purchase`);
      fetchVehicles();
    } catch (err) {
      alert(err.response?.data?.message || 'Purchase failed');
    }
  };

  const handleRestock = async (id) => {
    const qty = prompt('Enter restock quantity:');
    if (!qty || isNaN(qty) || Number(qty) <= 0) return;
    try {
      await API.post(`/vehicles/${id}/restock`, { quantity: Number(qty) });
      fetchVehicles();
    } catch (err) {
      alert(err.response?.data?.message || 'Restock failed');
    }
  };

  const handleFormSubmit = async (data) => {
    if (editingVehicle) {
      await API.put(`/vehicles/${editingVehicle._id}`, data);
    } else {
      await API.post('/vehicles', data);
    }
    setShowForm(false);
    setEditingVehicle(null);
    fetchVehicles();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Inventory</h1>
        {user?.role === 'admin' && (
          <button
            onClick={handleAdd}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm"
          >
            + Add Vehicle
          </button>
        )}
      </div>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Search by make or model..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md bg-gray-700 border border-gray-600 text-white placeholder-gray-500 rounded-lg px-3 py-2 focus:outline-none focus:border-red-500"
        />
      </div>

      {loading && <p className="text-gray-400">Loading...</p>}
      {error && <p className="text-red-400">{error}</p>}
      {!loading && !error && (
        <VehicleTable
          vehicles={filtered}
          isAdmin={user?.role === 'admin'}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onPurchase={handlePurchase}
          onRestock={handleRestock}
        />
      )}

      {showForm && (
        <VehicleForm
          vehicle={editingVehicle}
          onSubmit={handleFormSubmit}
          onClose={() => {
            setShowForm(false);
            setEditingVehicle(null);
          }}
        />
      )}
    </div>
  );
}
