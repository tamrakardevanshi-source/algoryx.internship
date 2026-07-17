import notifications from "../data/notificationData";

function NotificationCard() {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 h-full">
      <h2 className="text-xl font-semibold mb-4">🔔 Notifications</h2>

      <div className="space-y-4">
  {notifications.map((item) => (
    <div
      key={item.id}
      className="flex items-start gap-3 border-b pb-3"
    >
      <span
        className={`w-3 h-3 rounded-full mt-2 ${
          item.color === "green"
            ? "bg-green-500"
            : item.color === "yellow"
            ? "bg-yellow-500"
            : item.color === "blue"
            ? "bg-blue-500"
            : "bg-red-500"
        }`}
      ></span>

      <div>
        <p className="font-medium text-gray-800">
          {item.title}
        </p>

        <p className="text-sm text-gray-500">
          {item.time}
        </p>
      </div>
    </div>
  ))}
</div>
    </div>
  );
}

export default NotificationCard;