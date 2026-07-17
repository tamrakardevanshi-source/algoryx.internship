function ProfileCard() {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 text-center h-full">
      <img
        src="https://i.pravatar.cc/150"
        alt="Profile"
        className="w-24 h-24 rounded-full mx-auto mb-4"
      />

      <h2 className="text-xl font-semibold">
        Devanshi Tamrakar
      </h2>

      <p className="text-gray-500">
        Frontend Developer
      </p>

      <button className="mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
        View Profile
      </button>
    </div>
  );
}

export default ProfileCard;