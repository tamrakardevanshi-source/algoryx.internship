function ProfileCard() {
  return (
   <div className="bg-white rounded-xl shadow-md p-4 md:p-6 text-center h-full">
      <img
        src="https://i.pravatar.cc/150"
        alt="Profile"
        className="w-20 h-20 md:w-24 md:h-24 rounded-full mx-auto mb-4 border-4 border-blue-100 hover:scale-105 transition-transform duration-300"
      />

      <h2 className="text-lg md:text-xl font-semibold">
        Devanshi Tamrakar
      </h2>

      <p className="text-gray-500 mt-1">
        Frontend Developer
      </p>

     <button className="mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 hover:scale-105 transition-all duration-200">
        View Profile
      </button>
    </div>
  );
}

export default ProfileCard;