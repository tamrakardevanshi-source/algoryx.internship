// import { DashboardItems } from "../data/dashboardCardData";
function DashboardCard({ title, value, change, icon: Icon }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6
hover:-translate-y-2
hover:shadow-xl
transition-all
duration-300
cursor-pointer">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-500 text-sm">
            {title}
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {value}
          </h2>

          <p className="text-green-600 font-semibold mt-2 flex items-center gap-1">
            ↑ {change}
          </p>
        </div>

        <Icon className="text-4xl text-blue-600" />
      </div>
    </div>
  );
}

export default DashboardCard;