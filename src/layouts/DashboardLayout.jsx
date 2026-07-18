import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";
import { DashboardItems } from "../data/dashboardCardData";
import OrdersTable from "../components/OrdersTable";
import NotificationCard from "../components/NotificationCard";
import ProfileCard from "../components/ProfileCard";
import { useState } from "react";
function DashboardLayout() {
    const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="flex min-h-screen">
      
         <Sidebar
  isOpen={isOpen}
  setIsOpen={setIsOpen}
/>
  {isOpen && (
    <div
      className="fixed inset-0 bg-black/40 z-40 md:hidden"
      onClick={() => setIsOpen(false)}
    />
  )}
      

      <div className="flex-1 bg-gray-100">
          <Navbar setIsOpen={setIsOpen} />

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
           <OrdersTable />
     <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
       <NotificationCard />
       <ProfileCard />
  </div>
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;