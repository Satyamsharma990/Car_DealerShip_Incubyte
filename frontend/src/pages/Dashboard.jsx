import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';

export default function Dashboard() {
  const { user } = useAuth();
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const res = await API.get('/vehicles');
        setVehicles(res.data.data);
      } catch (err) {
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchVehicles();
  }, []);

  const totalVehicles = vehicles.length;
  const availableVehicles = vehicles.filter((v) => v.quantity > 0).length;
  const outOfStock = vehicles.filter((v) => v.quantity === 0).length;
  const totalValue = vehicles.reduce((sum, v) => sum + v.price * v.quantity, 0);

  if (loading) return <p className="text-gray-500">Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  const stats = [
    { label: 'Total Vehicles', value: totalVehicles },
    { label: 'Available', value: availableVehicles },
    { label: 'Out of Stock', value: outOfStock },
    { label: 'Total Inventory Value', value: `$${totalValue.toLocaleString()}` },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Welcome back, {user?.name}!
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-500">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
