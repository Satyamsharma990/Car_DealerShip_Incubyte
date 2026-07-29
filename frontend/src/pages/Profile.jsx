import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';

export default function Profile() {
  const { user } = useAuth();
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPurchases = async () => {
      try {
        const res = await API.get('/auth/purchases');
        setPurchases(res.data.data);
      } catch (err) {
        console.error('Failed to load purchases');
      } finally {
        setLoading(false);
      }
    };
    fetchPurchases();
  }, []);

  const totalSpent = purchases.reduce((sum, p) => sum + p.price, 0);

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric'
    });
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Profile</h1>

      {/* User Info Card */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 max-w-md mb-8">
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-sm text-gray-400">Name</p>
            <p className="text-lg font-medium text-white">{user?.name}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Email</p>
            <p className="text-lg font-medium text-white">{user?.email}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Role</p>
            <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
              user?.role === 'admin'
                ? 'bg-red-900/50 text-red-400'
                : 'bg-blue-900/50 text-blue-400'
            }`}>
              {user?.role}
            </span>
          </div>
        </div>
      </div>

      {/* Purchase History */}
      <h2 className="text-lg font-semibold text-white mb-4">Purchase History</h2>

      {loading ? (
        <p className="text-gray-400">Loading purchases...</p>
      ) : purchases.length === 0 ? (
        <p className="text-gray-400">No purchases yet.</p>
      ) : (
        <>
          <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-x-auto mb-4">
            <table className="w-full text-left">
              <thead className="bg-gray-900 border-b border-gray-700">
                <tr>
                  <th className="px-4 py-3 text-sm font-medium text-gray-400">Vehicle</th>
                  <th className="px-4 py-3 text-sm font-medium text-gray-400">Category</th>
                  <th className="px-4 py-3 text-sm font-medium text-gray-400">Price</th>
                  <th className="px-4 py-3 text-sm font-medium text-gray-400">Date</th>
                </tr>
              </thead>
              <tbody>
                {purchases.map((p) => (
                  <tr key={p._id} className="border-b border-gray-700 hover:bg-gray-700/50">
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

          <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 max-w-xs">
            <p className="text-sm text-gray-400">Total Spent</p>
            <p className="text-xl font-bold text-white">${totalSpent.toLocaleString()}</p>
          </div>
        </>
      )}
    </div>
  );
}
