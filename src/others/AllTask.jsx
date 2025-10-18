import React, { useContext } from "react";
import { AuthContext } from "../context/AuthProvider";

const AllTask = () => {
  const authData = useContext(AuthContext);

  return (
    <div className="bg-[#1c1c1c] p-5">
      {/* Header Row */}
      <div className="bg-gray-800 px-4 py-2 flex justify-between rounded">
        <h2 className="w-1/5 font-semibold text-white">Employee Name</h2>
        <h3 className="w-1/5 font-semibold text-white text-center">New Task</h3>
        <h5 className="w-1/5 font-semibold text-white text-center">
          Active Task
        </h5>
        <h5 className="w-1/5 font-semibold text-white text-center">
          Completed
        </h5>
        <h5 className="w-1/5 font-semibold text-white text-center">Failed</h5>
      </div>

      {/* Data Rows */}
      <div className="mt-4">
        {authData?.employees?.map((employee, index) => {
          return (
            <div
              key={employee.id || index}
              className="border-2 border-emerald-500 px-4 py-2 flex justify-between rounded mt-2"
            >
              <h2 className="w-1/5 text-white">{employee.firstName}</h2>
              <h3 className="w-1/5 text-blue-400 text-center">
                {employee.taskCounts.newTask}
              </h3>
              <h5 className="w-1/5 text-yellow-400 text-center">
                {employee.taskCounts.active}
              </h5>
              <h5 className="w-1/5 text-green-400 text-center">
                {employee.taskCounts.completed}
              </h5>
              <h5 className="w-1/5 text-red-400 text-center">
                {employee.taskCounts.failed}
              </h5>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AllTask;
