import { FaBars, FaBell, FaSearch } from "react-icons/fa";
function Navbar({ setIsOpen }) {
  return (
   <nav className="h-16 bg-white shadow-sm border-b flex items-center justify-between px-4 md:px-6">
      <div className="flex items-center gap-3">
  <button
    onClick={() => setIsOpen((prev) => !prev)}
    className="md:hidden text-2xl"
  >
    <FaBars />
  </button>

  <h2 className="text-xl md:text-2xl font-semibold text-gray-800">
    Dashboard
  </h2>
</div>

      <div className="flex items-center gap-2 md:gap-4">
      <div className="hidden md:flex items-center border border-gray-300 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
  <FaSearch className="text-gray-400 mr-2" />

  <input
    type="text"
    placeholder="Search..."
    className="outline-none bg-transparent"
  />
</div>

        <button className="text-xl text-gray-600 hover:text-blue-600 transition-colors duration-200">
  <FaBell />
</button>

        <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">
          D
        </div>
      </div>
    </nav>
  );
}

export default Navbar;