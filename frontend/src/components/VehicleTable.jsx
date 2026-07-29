export default function VehicleTable({ vehicles, isAdmin, onEdit, onDelete, onPurchase, onRestock }) {
  if (vehicles.length === 0) {
    return <p className="text-gray-500">No vehicles found.</p>;
  }

  return (
    <div className="bg-gray-800 rounded-lg shadow overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-gray-900 border-b border-gray-700">
          <tr>
            <th className="px-4 py-3 text-sm font-medium text-gray-400">Make</th>
            <th className="px-4 py-3 text-sm font-medium text-gray-400">Model</th>
            <th className="px-4 py-3 text-sm font-medium text-gray-400">Category</th>
            <th className="px-4 py-3 text-sm font-medium text-gray-400">Price</th>
            <th className="px-4 py-3 text-sm font-medium text-gray-400">Quantity</th>
            <th className="px-4 py-3 text-sm font-medium text-gray-400">Actions</th>
          </tr>
        </thead>
        <tbody>
          {vehicles.map((v) => (
            <tr key={v._id} className="border-b border-gray-700 hover:bg-gray-700/50">
              <td className="px-4 py-3 text-sm text-gray-300">{v.make}</td>
              <td className="px-4 py-3 text-sm text-gray-300">{v.model}</td>
              <td className="px-4 py-3 text-sm text-gray-300">{v.category}</td>
              <td className="px-4 py-3 text-sm text-gray-300">${v.price.toLocaleString()}</td>
              <td className="px-4 py-3 text-sm text-gray-300">
                <span className={v.quantity === 0 ? 'text-red-500 font-medium' : ''}>
                  {v.quantity}
                </span>
              </td>
              <td className="px-4 py-3 text-sm text-gray-300">
                <div className="flex gap-2">
                  <button
                    onClick={() => onPurchase(v._id)}
                    disabled={v.quantity === 0}
                    className="text-green-600 hover:underline disabled:text-gray-400 disabled:no-underline"
                  >
                    Buy
                  </button>
                  {isAdmin && (
                    <>
                      <button onClick={() => onEdit(v)} className="text-blue-600 hover:underline">Edit</button>
                      <button onClick={() => onDelete(v._id)} className="text-red-600 hover:underline">Delete</button>
                      <button onClick={() => onRestock(v._id)} className="text-purple-600 hover:underline">Restock</button>
                    </>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
