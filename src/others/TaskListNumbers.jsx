import React from "react";

const TaskListNumbers = ({ data }) => {
  return (
    <div className="mt-5 flex flex-wrap justify-center gap-5 px-4 h-1/3">
      <div className="rounded-2xl py-5 px-10 h-40 w-40 bg-red-400 flex flex-col items-center justify-center">
        <h2 className="text-3xl font-semibold">{data.taskCounts.newTask}</h2>
        <h3 className="text-xl font-medium mt-2">New Task</h3>
      </div>
      <div className="rounded-2xl py-5 px-10 h-40 w-40 bg-blue-400 flex flex-col items-center justify-center">
        <h2 className="text-3xl font-semibold">{data.taskCounts.completed}</h2>
        <h3 className="text-xl font-medium mt-2">Completed Task</h3>
      </div>
      <div className="rounded-2xl py-5 px-10 h-40 w-40 bg-green-400 flex flex-col items-center justify-center">
        <h2 className="text-3xl font-semibold">{data.taskCounts.failed}</h2>
        <h3 className="text-xl font-medium mt-2">Failed Task</h3>
      </div>
      <div className="rounded-2xl py-5 px-10 h-40 w-40 bg-yellow-400 flex flex-col items-center justify-center">
        <h2 className="text-3xl font-semibold">{data.taskCounts.active}</h2>
        <h3 className="text-xl font-medium mt-2">Active Task</h3>
      </div>
    </div>
  );
};

export default TaskListNumbers;
