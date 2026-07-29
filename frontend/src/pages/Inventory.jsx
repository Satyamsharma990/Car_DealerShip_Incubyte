import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import API from '../api/axios';
import VehicleTable from '../components/VehicleTable';
import VehicleForm from '../components/VehicleForm';
import VehicleCard from '../components/VehicleCard';
import PurchaseModal from '../components/PurchaseModal';
import ConfirmModal from '../components/ConfirmModal';
import RestockModal from '../components/RestockModal';

export default function Inventory() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [vehicles, setVehicles] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  
  const [purchasingVehicle, setPurchasingVehicle] = useState(null);
  const [deletingVehicle, setDeletingVehicle] = useState(null);
  const [restockingVehicle, setRestockingVehicle] = useState(null);

  const fetchVehicles = async () => {
    try {
      setLoading(true);
      const res = await API.get('/vehicles');
      setVehicles(res.data.data);
      setError('');
    } catch (err) {
      setError('Failed to load vehicles');
      showToast('Failed to load vehicles', 'error');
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

  const handleConfirmDelete = async () => {
    try {
      await API.delete(`/vehicles/${deletingVehicle._id}`);
      showToast('Vehicle deleted', 'success');
      fetchVehicles();
    } catch (err) {
      showToast(err.response?.data?.message || 'Delete failed', 'error');
    } finally {
      setDeletingVehicle(null);
    }
  };

  const handlePurchaseSuccess = (err) => {
    if (err) {
      showToast(err.response?.data?.message || 'Purchase failed', 'error');
    } else {
      showToast('Vehicle purchased successfully!', 'success');
      fetchVehicles();
    }
    setPurchasingVehicle(null);
  };

  const handleRestockSuccess = (err) => {
    if (err) {
      showToast(err.response?.data?.message || 'Restock failed', 'error');
    } else {
      showToast('Vehicle restocked', 'success');
      fetchVehicles();
    }
    setRestockingVehicle(null);
  };

  const handleFormSubmit = async (data) => {
    try {
      if (editingVehicle) {
        await API.put(`/vehicles/${editingVehicle._id}`, data);
        showToast('Vehicle updated', 'success');
      } else {
        await API.post('/vehicles', data);
        showToast('Vehicle added', 'success');
      }
      setShowForm(false);
      setEditingVehicle(null);
      fetchVehicles();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to save vehicle', 'error');
      throw err; // throw so form can handle loading state if needed
    }
  };

  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
        <h1 className="text-3xl font-bold text-white">Inventory</h1>
        {user?.role === 'admin' && (
          <button
            onClick={handleAdd}
            className="bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg transition-all"
          >
            + Add Vehicle
          </button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="text-gray-400">🔍</span>
          </div>
          <input
            type="text"
            placeholder="Search by make or model..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/[0.05] border border-white/[0.1] text-white placeholder-gray-500 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-rose-500/50 transition-all shadow-sm"
          />
        </div>
        <div className="flex bg-white/[0.05] border border-white/[0.1] rounded-xl p-1 shrink-0 h-[50px] items-center">
          <button
            onClick={() => setViewMode('grid')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              viewMode === 'grid' ? 'bg-white/10 text-white shadow-sm' : 'text-gray-400 hover:text-white'
            }`}
          >
            Grid
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              viewMode === 'table' ? 'bg-white/10 text-white shadow-sm' : 'text-gray-400 hover:text-white'
            }`}
          >
            Table
          </button>
        </div>
      </div>

      {loading && (
        <div className="text-center py-20">
          <p className="text-gray-400 animate-pulse">Loading inventory...</p>
        </div>
      )}
      
      {!loading && !error && filtered.length === 0 && (
        <div className="text-center py-20 bg-white/[0.02] border border-white/[0.05] rounded-2xl">
          <p className="text-gray-400">No vehicles found.</p>
        </div>
      )}

      {!loading && !error && filtered.length > 0 && (
        viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((v) => (
              <VehicleCard
                key={v._id}
                vehicle={v}
                isAdmin={user?.role === 'admin'}
                onPurchase={setPurchasingVehicle}
                onEdit={handleEdit}
                onDelete={setDeletingVehicle}
                onRestock={setRestockingVehicle}
              />
            ))}
          </div>
        ) : (
          <VehicleTable
            vehicles={filtered}
            isAdmin={user?.role === 'admin'}
            onEdit={handleEdit}
            onDelete={setDeletingVehicle}
            onPurchase={setPurchasingVehicle}
            onRestock={setRestockingVehicle}
          />
        )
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

      {purchasingVehicle && (
        <PurchaseModal
          vehicle={purchasingVehicle}
          onClose={() => setPurchasingVehicle(null)}
          onSuccess={handlePurchaseSuccess}
        />
      )}

      {deletingVehicle && (
        <ConfirmModal
          title="Delete Vehicle"
          message={`Are you sure you want to delete ${deletingVehicle.make} ${deletingVehicle.model}?`}
          confirmLabel="Delete"
          variant="danger"
          onClose={() => setDeletingVehicle(null)}
          onConfirm={handleConfirmDelete}
        />
      )}

      {restockingVehicle && (
        <RestockModal
          vehicle={restockingVehicle}
          onClose={() => setRestockingVehicle(null)}
          onSuccess={handleRestockSuccess}
        />
      )}
    </div>
  );
}
