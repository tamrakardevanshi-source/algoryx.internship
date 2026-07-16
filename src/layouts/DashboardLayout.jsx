import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";
import { DashboardItems } from "../data/dashboardCardData";
function DashboardLayout() {
  return (
    <div className="flex min-h-screen">
      
         <Sidebar />
      

      <div className="flex-1 bg-gray-100">
          <Navbar />

        <main className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {DashboardItems.map((item) => (
    <DashboardCard
      key={item.id}
      title={item.title}
      value={item.value}
      change={item.change}
      icon={item.icon}
    />
     ))}
    </div>
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;