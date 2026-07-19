function DashboardCard({ title, value, change, icon: Icon }) {
  return (
    <div className="
    bg-white 
    rounded-xl 
    shadow-md 
    p-4 md:p-6
    hover:-translate-y-1
    hover:scale-[1.02]
    hover:shadow-xl
    transition-all
    duration-300
    cursor-pointer">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-500 text-sm">
            {title}
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-2">
            {value}
          </h2>

          <p className="text-green-600 font-semibold mt-2 flex items-center gap-1">
            ↑ {change}
          </p>
        </div>

        <div className="w-16 h-16 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
        <Icon className="text-3xl md:text-3xl text-blue-600" />
       </div>
      </div>
    </div>
  );
}

export default DashboardCard;