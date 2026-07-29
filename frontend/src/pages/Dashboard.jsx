import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';

export default function Dashboard() {
  const { user } = useAuth();
  const [vehicles, setVehicles] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const vehicleRes = await API.get('/vehicles');
        setVehicles(vehicleRes.data.data);

        // admin sees all purchases, user sees their own
        const purchaseUrl = user?.role === 'admin'
          ? '/auth/purchases/all'
          : '/auth/purchases';
        const purchaseRes = await API.get(purchaseUrl);
        setPurchases(purchaseRes.data.data);
      } catch (err) {
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  if (loading) return <p className="text-gray-400">Loading...</p>;
  if (error) return <p className="text-red-400">{error}</p>;

  const totalVehicles = vehicles.length;
  const availableVehicles = vehicles.filter((v) => v.quantity > 0).length;
  const outOfStock = vehicles.filter((v) => v.quantity === 0).length;
  const totalValue = vehicles.reduce((sum, v) => sum + v.price * v.quantity, 0);

  const stats = [
    { label: 'Total Vehicles', value: totalVehicles },
    { label: 'Available', value: availableVehicles },
    { label: 'Out of Stock', value: outOfStock },
    { label: 'Inventory Value', value: `$${totalValue.toLocaleString()}` },
  ];

  // format date nicely
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric'
    });
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">
        Welcome back, {user?.name}!
      </h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-gray-800 border border-gray-700 rounded-lg p-6">
            <p className="text-sm text-gray-400">{stat.label}</p>
            <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Purchases Section */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">
          {user?.role === 'admin' ? 'Recent Purchases (All Users)' : 'My Recent Purchases'}
        </h2>

        {purchases.length === 0 ? (
          <p className="text-gray-400">No purchases yet.</p>
        ) : (
          <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-900 border-b border-gray-700">
                <tr>
                  {user?.role === 'admin' && (
                    <th className="px-4 py-3 text-sm font-medium text-gray-400">Buyer</th>
                  )}
                  <th className="px-4 py-3 text-sm font-medium text-gray-400">Vehicle</th>
                  <th className="px-4 py-3 text-sm font-medium text-gray-400">Category</th>
                  <th className="px-4 py-3 text-sm font-medium text-gray-400">Price</th>
                  <th className="px-4 py-3 text-sm font-medium text-gray-400">Date</th>
                </tr>
              </thead>
              <tbody>
                {purchases.slice(0, 10).map((p) => (
                  <tr key={p._id} className="border-b border-gray-700 hover:bg-gray-700/50">
                    {user?.role === 'admin' && (
                      <td className="px-4 py-3 text-sm text-gray-300">
                        {p.user?.name || 'Unknown'}
                      </td>
                    )}
                    <td className="px-4 py-3 text-sm text-gray-300">
                      {p.vehicleMake} {p.vehicleModel}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-300">{p.category}</td>
                    <td className="px-4 py-3 text-sm text-gray-300">${p.price.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm text-gray-300">{formatDate(p.purchasedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
