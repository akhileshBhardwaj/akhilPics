import React from "react";

const FavrouitesHeader = ({ count, onBack }) => {
  return (
    <div className=" mb-6 flex items-center justify-between">
      <h2 className="text-2xl font-bold text-white ">My Favrouits ({count})</h2>
      <button onClick={onBack} className="text-gray-400 hover:text-white transition duration-300 text-sm"> Back to Search </button>
    </div>
  );
};

export default FavrouitesHeader;
