import React from "react";

const Header = ({ data, changeUser }) => {
  const logOutUser = () => {
    localStorage.removeItem("loggedInUser");
    changeUser(null);
  };

  return (
    <div className="p-5 bg-[#1c1c1c] overflow-auto">
      <div className="flex items-center justify-between pb-4 border-b border-gray-700">
        <h1 className="text-white text-3xl font-semibold">
          Hello <br />
          <span className="text-emerald-400">
            {data?.firstName || "Utkarsh"} 👋
          </span>
        </h1>
        <button
          onClick={logOutUser}
          className="bg-red-500 text-lg font-medium text-white px-5 py-2 rounded-sm hover:bg-red-600 transition"
        >
          LOGOUT
        </button>
      </div>
    </div>
  );
};

export default Header;
