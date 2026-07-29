export default function VehicleTable({ vehicles, isAdmin, onEdit, onDelete, onPurchase, onRestock }) {
  if (vehicles.length === 0) return null;

  const getCategoryBadge = (cat) => {
    return {
      SUV: 'bg-blue-500/20 text-blue-400',
      Sedan: 'bg-emerald-500/20 text-emerald-400',
      Truck: 'bg-amber-500/20 text-amber-400',
      Hatchback: 'bg-purple-500/20 text-purple-400'
    }[cat] || 'bg-gray-500/20 text-gray-400';
  };

  const getStockStatus = (qty) => {
    if (qty > 5) return { color: 'text-emerald-400', dot: 'bg-emerald-400' };
    if (qty > 0) return { color: 'text-amber-400', dot: 'bg-amber-400' };
    return { color: 'text-rose-400', dot: 'bg-rose-400' };
  };

  return (
    <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-1 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left whitespace-nowrap">
          <thead>
            <tr className="border-b border-white/[0.08]">
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Make</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Model</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Category</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Price</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Stock</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.05]">
            {vehicles.map((v) => {
              const stock = getStockStatus(v.quantity);
              return (
                <tr key={v._id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4 text-sm text-white font-medium">{v.make}</td>
                  <td className="px-6 py-4 text-sm text-gray-300">{v.model}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-md text-xs font-semibold ${getCategoryBadge(v.category)}`}>
                      {v.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-white">
                    ${v.price.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${stock.dot}`}></span>
                      <span className={`font-medium ${stock.color}`}>{v.quantity}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onPurchase(v)}
                        disabled={v.quantity === 0}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition-colors disabled:opacity-50 disabled:hover:bg-emerald-500/20"
                      >
                        Buy
                      </button>
                      {isAdmin && (
                        <>
                          <button
                            onClick={() => onEdit(v)}
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30 transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => onRestock(v)}
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-violet-500/20 text-violet-400 hover:bg-violet-500/30 transition-colors"
                          >
                            Restock
                          </button>
                          <button
                            onClick={() => onDelete(v)}
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 transition-colors"
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
