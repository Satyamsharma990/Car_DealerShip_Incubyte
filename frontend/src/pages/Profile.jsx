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

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  };

  return (
    <div className="font-['Inter'] animate-fadeIn max-w-5xl mx-auto pb-10">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-rose-400 to-violet-400 bg-clip-text text-transparent inline-block">
          Your Profile
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: User Info & Summary */}
        <div className="md:col-span-1 space-y-6">
          {/* User Info Card */}
          <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />
            
            <div className="flex flex-col items-center text-center mb-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-rose-500 to-violet-600 flex items-center justify-center text-3xl font-bold text-white shadow-lg mb-4 ring-4 ring-white/[0.05]">
                {getInitials(user?.name)}
              </div>
              <h2 className="text-xl font-bold text-white">{user?.name}</h2>
              <p className="text-gray-400 text-sm mt-1">{user?.email}</p>
              
              <div className="mt-4">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide ${
                  user?.role === 'admin'
                    ? 'bg-gradient-to-r from-rose-500/20 to-rose-600/20 text-rose-400 border border-rose-500/30'
                    : 'bg-gradient-to-r from-indigo-500/20 to-blue-600/20 text-indigo-400 border border-indigo-500/30'
                }`}>
                  {user?.role === 'admin' ? 'Administrator' : 'Customer'}
                </span>
              </div>
            </div>
          </div>

          {/* Total Spent Card */}
          <div className="bg-gradient-to-br from-rose-600/20 to-violet-600/20 backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-white/[0.02]" />
            <div className="relative z-10 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/[0.1] flex items-center justify-center border border-white/[0.1]">
                <svg className="w-6 h-6 text-rose-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-rose-200/70 mb-1">Total Lifetime Spent</p>
                <p className="text-2xl font-bold text-white">
                  ${totalSpent.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Purchase History */}
        <div className="md:col-span-2">
          <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl shadow-xl overflow-hidden h-full">
            <div className="p-6 border-b border-white/[0.05]">
              <h2 className="text-xl font-semibold text-white flex items-center gap-3">
                Purchase History
                <span className="bg-white/[0.05] text-gray-300 text-xs py-1 px-2.5 rounded-full border border-white/[0.1]">
                  {purchases.length} orders
                </span>
              </h2>
            </div>

            <div className="p-6">
              {loading ? (
                <div className="flex justify-center py-10">
                  <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-rose-500"></div>
                </div>
              ) : purchases.length === 0 ? (
                <div className="text-center py-16">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/[0.05] mb-4">
                    <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <p className="text-white font-medium text-lg">No purchases yet</p>
                  <p className="text-gray-400 mt-1">When you buy a car, it will appear here.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {purchases.map((p) => (
                    <div key={p._id} className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-4 hover:bg-white/[0.04] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-white/[0.05] flex items-center justify-center flex-shrink-0 border border-white/[0.05]">
                          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-white font-medium">{p.vehicleMake} {p.vehicleModel}</h3>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-xs text-gray-400">{formatDate(p.purchasedAt)}</span>
                            <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                            <span className="text-xs text-rose-400 font-medium">{p.category}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right sm:text-left">
                        <span className="inline-block px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20 text-sm">
                          ${p.price.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
