import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';

function useCountUp(target, duration = 1000) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (target === 0) { setCount(0); return; }
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return count;
}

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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-rose-500"></div>
      </div>
    );
  }
  if (error) {
    return (
      <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-xl">
        {error}
      </div>
    );
  }

  const totalVehicles = vehicles.length;
  const availableVehicles = vehicles.filter((v) => v.quantity > 0).length;
  const outOfStock = vehicles.filter((v) => v.quantity === 0).length;
  const totalValue = vehicles.reduce((sum, v) => sum + v.price * v.quantity, 0);

  // format date nicely
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric'
    });
  };

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
  });

  return (
    <div className="font-['Inter'] animate-fadeIn">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-rose-400 to-violet-400 bg-clip-text text-transparent inline-block mb-2">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-gray-400 text-sm md:text-base">{currentDate}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard
          index={0}
          label="Total Vehicles"
          value={totalVehicles}
          color="text-violet-400"
          bgIcon="bg-violet-500/10"
          icon={
            <svg className="w-6 h-6 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          }
        />
        <StatCard
          index={1}
          label="Available"
          value={availableVehicles}
          color="text-emerald-400"
          bgIcon="bg-emerald-500/10"
          icon={
            <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <StatCard
          index={2}
          label="Out of Stock"
          value={outOfStock}
          color="text-amber-400"
          bgIcon="bg-amber-500/10"
          icon={
            <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          }
        />
        <StatCard
          index={3}
          label="Inventory Value"
          value={totalValue}
          isCurrency
          color="text-rose-400"
          bgIcon="bg-rose-500/10"
          icon={
            <svg className="w-6 h-6 text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
      </div>

      {/* Recent Purchases Section */}
      <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 shadow-xl overflow-hidden" style={{ animationDelay: '400ms' }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white flex items-center gap-3">
            {user?.role === 'admin' ? 'Recent Purchases (All Users)' : 'My Recent Purchases'}
            <span className="bg-rose-500/20 text-rose-400 text-xs py-1 px-2.5 rounded-full border border-rose-500/20">
              {purchases.length} total
            </span>
          </h2>
        </div>

        {purchases.length === 0 ? (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/[0.05] mb-4">
              <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <p className="text-gray-400 text-lg">No purchases found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left whitespace-nowrap">
              <thead>
                <tr className="border-b border-white/[0.08]">
                  {user?.role === 'admin' && (
                    <th className="px-4 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Buyer</th>
                  )}
                  <th className="px-4 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Vehicle</th>
                  <th className="px-4 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Category</th>
                  <th className="px-4 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Price</th>
                  <th className="px-4 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                {purchases.slice(0, 10).map((p) => (
                  <tr key={p._id} className="hover:bg-white/[0.02] transition-colors">
                    {user?.role === 'admin' && (
                      <td className="px-4 py-4 text-sm text-gray-300 font-medium">
                        {p.user?.name || 'Unknown'}
                      </td>
                    )}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-white/[0.05] flex items-center justify-center flex-shrink-0">
                          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                          </svg>
                        </div>
                        <span className="text-sm font-medium text-white">{p.vehicleMake} {p.vehicleModel}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/[0.05] text-gray-300 border border-white/[0.1]">
                        {p.category}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm font-semibold text-white">
                      ${p.price.toLocaleString()}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-400">
                      {formatDate(p.purchasedAt)}
                    </td>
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

// Sub-component for stats to keep logic clean
function StatCard({ index, label, value, color, icon, bgIcon, isCurrency = false }) {
  const animatedValue = useCountUp(value, 1500);
  const displayValue = isCurrency 
    ? `$${animatedValue.toLocaleString()}`
    : animatedValue.toLocaleString();

  return (
    <div 
      className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 relative overflow-hidden group hover:bg-white/[0.05] transition-all duration-300"
      style={{ 
        animationFillMode: 'both',
        animationDelay: `${index * 100}ms`
      }}
    >
      <div className="flex items-center justify-between relative z-10">
        <div>
          <p className="text-sm font-medium text-gray-400 mb-2">{label}</p>
          <h3 className={`text-3xl font-bold ${color}`}>{displayValue}</h3>
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${bgIcon}`}>
          {icon}
        </div>
      </div>
      {/* Decorative gradient blob */}
      <div className={`absolute -bottom-6 -right-6 w-24 h-24 rounded-full ${bgIcon} blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
    </div>
  );
}
