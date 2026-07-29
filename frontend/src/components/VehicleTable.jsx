export default function VehicleTable({ vehicles, isAdmin, onEdit, onDelete, onPurchase, onRestock }) {
  if (vehicles.length === 0) {
    return <p className="text-gray-500">No vehicles found.</p>;
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="px-4 py-3 text-sm font-medium text-gray-600">Make</th>
            <th className="px-4 py-3 text-sm font-medium text-gray-600">Model</th>
            <th className="px-4 py-3 text-sm font-medium text-gray-600">Category</th>
            <th className="px-4 py-3 text-sm font-medium text-gray-600">Price</th>
            <th className="px-4 py-3 text-sm font-medium text-gray-600">Quantity</th>
            <th className="px-4 py-3 text-sm font-medium text-gray-600">Actions</th>
          </tr>
        </thead>
        <tbody>
          {vehicles.map((v) => (
            <tr key={v._id} className="border-b hover:bg-gray-50">
              <td className="px-4 py-3 text-sm">{v.make}</td>
              <td className="px-4 py-3 text-sm">{v.model}</td>
              <td className="px-4 py-3 text-sm">{v.category}</td>
              <td className="px-4 py-3 text-sm">${v.price.toLocaleString()}</td>
              <td className="px-4 py-3 text-sm">
                <span className={v.quantity === 0 ? 'text-red-500 font-medium' : ''}>
                  {v.quantity}
                </span>
              </td>
              <td className="px-4 py-3 text-sm">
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
