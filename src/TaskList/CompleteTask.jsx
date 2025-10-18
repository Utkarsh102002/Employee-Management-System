import React from "react";

const CompleteTask = ({ data }) => {
  return (
    <div className="flex-shrink-0 w-[300px] p-5 bg-green-400 rounded-xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="bg-red-600 text-white text-sm px-3 py-1 rounded">
          {data.category}
        </h3>
        <h4 className="text-sm">{data.date}</h4>
      </div>
      <h2 className="mt-5 text-2xl font-semibold">{data.title}</h2>
      <p className="text-sm mt-2">{data.description}</p>
      <div className="mt-6">
        <button className="bg-green-600 hover:bg-green-700 w-full py-2 px-2 text-sm text-white rounded font-medium">
          ✓ Completed
        </button>
      </div>
    </div>
  );
};

export default CompleteTask;
