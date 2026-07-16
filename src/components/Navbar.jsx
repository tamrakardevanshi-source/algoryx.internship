function Navbar() {
  return (
    <nav className="h-16 bg-white shadow-sm border-b flex items-center justify-between px-6">
      <h2 className="text-2xl font-semibold text-gray-800">
        Dashboard
      </h2>

      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Search..."
          className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button className="text-2xl">
          🔔
        </button>

        <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">
          D
        </div>
      </div>
    </nav>
  );
}

export default Navbar;