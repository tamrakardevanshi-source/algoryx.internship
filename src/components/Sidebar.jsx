import { sidebarItems } from "../data/sidebarData";
function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white flex flex-col">
      
      {/* Logo */}
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold">
          Admin Panel
        </h1>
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
