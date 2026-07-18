import orders from "../data/ordersData";
import { useState } from "react";
const OrdersTable = () => {
  // for filtering status
  const [filter, setFilter] = useState("All");
  // for searh bar 
  const [search, setSearch] = useState("");
  // change state for both the search bar and filter 
  const filteredOrders = orders.filter((order) => {
  const matchesFilter =
    filter === "All" || order.status === filter;

  const matchesSearch =
    order.customer.toLowerCase().includes(search.toLowerCase());

  return matchesFilter && matchesSearch;
});
    return (
    <div className="bg-white rounded-xl shadow-md p-4 md:p-6 mt-6">
      <h2 className="text-xl font-semibold mb-4">Recent Orders</h2>
        {/* Filter Buttons */}
  <div className="flex flex-wrap gap-3 mb-4">
    <button
      onClick={() => setFilter("All")}
      className={`px-4 py-2 rounded-lg transition-all duration-200 ${
        filter === "All"
          ? "bg-blue-600 text-white"
          : "bg-gray-200 hover:bg-gray-300"
      }`}
    >
      All
    </button>

    <button
      onClick={() => setFilter("Pending")}
      className={`px-4 py-2 rounded-lg transition-all duration-200 ${
        filter === "Pending"
          ? "bg-yellow-500 text-white"
          : "bg-gray-200 hover:bg-gray-300"
      }`}
    >
      Pending
    </button>

    <button
      onClick={() => setFilter("Completed")}
      className={`px-4 py-2 rounded-lg transition-all duration-200 ${
        filter === "Completed"
          ? "bg-green-600 text-white"
          : "bg-gray-200 hover:bg-gray-300"
      }`}
    >
      Completed
    </button>

    <button
      onClick={() => setFilter("Cancelled")}
      className={`px-4 py-2 rounded-lg transition-all duration-200 ${
        filter === "Cancelled"
          ? "bg-red-600 text-white"
          : "bg-gray-200 hover:bg-gray-300"
      }`}
    >
      Cancelled
    </button>
  </div>
        {/* search bar input  */}
        <input
     type="text"
     placeholder="🔍 Search customer..."
     value={search}
     onChange={(e) => setSearch(e.target.value)}
     className="w-full md:w-80 border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
/>
      <div className="overflow-x-auto">
        <table className="min-w-[600px] w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left text-gray-600 uppercase text-sm">
              <th className="p-3">Order ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>

          <tbody>
            { filteredOrders.length===0 ? (<tr><td colSpan={4}   className="p-6 text-center text-gray-500">Try changing the filters.</td></tr>)
            :
            filteredOrders.map((order) => (
              <tr
                key={order.orderId}
                className="border-b hover:bg-blue-50 transition-colors duration-200"
              >
                <td className="p-3">{order.orderId}</td>

                <td className="p-3">{order.customer}</td>

                <td className="p-3 font-medium">₹{order.amount}</td>

                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium
                    ${
                      order.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : order.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrdersTable;