import React from "react";

const AcceptTask = ({ data }) => {
  return (
    <div className="flex-shrink-0 w-[300px] p-5 bg-yellow-400 rounded-xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="bg-red-600 text-white text-sm px-3 py-1 rounded">
          {data.category}
        </h3>
        <h4 className="text-sm">{data.date}</h4>
      </div>
      <h2 className="mt-5 text-2xl font-semibold">{data.title}</h2>
      <p className="text-sm mt-2">{data.description}</p>
      <div className="flex justify-between mt-6 gap-2">
        <button className="bg-green-500 hover:bg-green-600 py-1 px-2 text-sm text-white rounded">
          Mark as Completed
        </button>
        <button className="bg-red-500 hover:bg-red-600 py-1 px-2 text-sm text-white rounded">
          Mark as Failed
        </button>
      </div>
    </div>
  );
};

export default AcceptTask;
