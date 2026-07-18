import { sidebarItems } from "../data/sidebarData";
function Sidebar({ isOpen , setIsOpen}) {
  return (
    // <aside className="w-64 min-h-screen bg-slate-900 text-white flex flex-col">
      // <aside className="hidden md:flex md:w-64 min-h-screen bg-slate-900 text-white flex-col">
      <aside
  className={`
    fixed top-0 left-0 z-50
    w-56 md:w-64 min-h-screen
    bg-slate-900 text-white
    flex flex-col
    transform transition-transform duration-300
    ${isOpen ? "translate-x-0" : "-translate-x-full"}
    md:translate-x-0 md:static
  `}
>
      {/* Logo */}
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold">
          Admin Panel
        </h1>
        <button
    onClick={() => setIsOpen(false)}
    className="md:hidden text-2xl"
  >
    ✖
  </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">

        <ul className="space-y-2">
       {sidebarItems.map((item) => {
        const Icon = item.icon;

        return (
      <li
        key={item.id}
        className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700 cursor-pointer transition"
      >
        <Icon size={20} />
        <span>{item.title}</span>
      </li>
    );
  })}
</ul>

      </nav>

      {/* Bottom Profile */}

      <div className="border-t border-slate-700 p-4">
        <p className="font-semibold">
          Devanshi Tamrakar
        </p>

        <p className="text-sm text-gray-400">
          Admin
        </p>
      </div>

    </aside>
  );
}

export default Sidebar;
