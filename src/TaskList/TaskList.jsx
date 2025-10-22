import React from "react";
import AcceptTask from "./AcceptTask";
import NewTask from "./NewTask";
import CompleteTask from "./CompleteTask";
import FailedTask from "./FailedTask";

const TaskList = ({ data }) => {
  const renderTask = (task, index) => {
   
    if (task.failed) {
      return <FailedTask key={index} data={task} />;
    }
    if (task.completed) {
      return <CompleteTask key={index} data={task} />;
    }
    if (task.newTask) {
      return <NewTask key={index} data={task} />;
    }
    if (task.active) {
      return <AcceptTask key={index} data={task} />;
    }
    return null;
  };

  return (
    <div
      id="tasklist"
      className=" overflow-x-auto flex gap-5 items-start justify-start px-5 py-5 mt-10 h-[50%] w-full"
    >
      {data?.tasks?.map((task, index) => renderTask(task, index))}
    </div>
  );
};

export default TaskList;
