export default function VehicleCard({ vehicle, isAdmin, onPurchase, onEdit, onDelete, onRestock }) {
  const getCategoryBadge = (cat) => {
    return {
      SUV: 'bg-blue-500/20 text-blue-400',
      Sedan: 'bg-emerald-500/20 text-emerald-400',
      Truck: 'bg-amber-500/20 text-amber-400',
      Hatchback: 'bg-purple-500/20 text-purple-400'
    }[cat] || 'bg-gray-500/20 text-gray-400';
  };

  const getStockStatus = (qty) => {
    if (qty > 5) return { color: 'bg-emerald-400', text: 'In Stock' };
    if (qty > 0) return { color: 'bg-amber-400', text: 'Low Stock' };
    return { color: 'bg-rose-400', text: 'Out of Stock' };
  };

  const stock = getStockStatus(vehicle.quantity);

  return (
    <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-5 hover:scale-[1.02] transition-transform duration-300 flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <span className={`px-2 py-1 rounded-md text-xs font-semibold ${getCategoryBadge(vehicle.category)}`}>
          {vehicle.category}
        </span>
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${stock.color}`}></span>
          <span className="text-xs text-gray-400">{stock.text}</span>
        </div>
      </div>
      
      <div className="flex-1">
        <h3 className="text-xl font-bold text-white mb-1 truncate">{vehicle.make}</h3>
        <p className="text-gray-400 text-sm mb-4 truncate">{vehicle.model}</p>
        <p className="text-2xl font-bold text-white mb-6">${vehicle.price.toLocaleString()}</p>
      </div>

      <div className="flex flex-col gap-2 mt-auto">
        <button
          onClick={() => onPurchase(vehicle)}
          disabled={vehicle.quantity === 0}
          className="w-full bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 py-2 rounded-xl text-sm font-semibold transition-all disabled:opacity-50 disabled:hover:bg-emerald-500/20"
        >
          Buy
        </button>
        
        {isAdmin && (
          <div className="flex gap-2 w-full mt-2">
            <button
              onClick={() => onEdit(vehicle)}
              className="flex-1 bg-white/[0.05] hover:bg-white/[0.1] text-gray-300 py-2 rounded-xl text-xs font-medium transition-all"
            >
              Edit
            </button>
            <button
              onClick={() => onRestock(vehicle)}
              className="flex-1 bg-white/[0.05] hover:bg-white/[0.1] text-gray-300 py-2 rounded-xl text-xs font-medium transition-all"
            >
              Restock
            </button>
            <button
              onClick={() => onDelete(vehicle)}
              className="flex-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 py-2 rounded-xl text-xs font-medium transition-all"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
