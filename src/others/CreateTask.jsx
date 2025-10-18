import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthProvider";

const CreateTask = () => {
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [category, setCategory] = useState("");

  const authData = useContext(AuthContext);

  const submitHandler = (e) => {
    e.preventDefault();

    const newTask = {
      title: taskTitle,
      description: taskDescription,
      date: taskDate,
      category,
      active: false,
      newTask: true,
      completed: false,
      failed: false,
    };

    const data = JSON.parse(localStorage.getItem("employees"));

    if (data) {
      let taskAssigned = false;

      data.forEach(function (elem) {
        if (assignedTo === elem.firstName) {
          elem.tasks.push(newTask);
          elem.taskCounts.newTask += 1;
          taskAssigned = true;
        }
      });

      if (taskAssigned) {
        localStorage.setItem("employees", JSON.stringify(data));

        // Refresh context data if function exists
        if (authData?.refreshData) {
          authData.refreshData();
        }

        alert("Task created and assigned successfully!");
        console.log("New Task Created:", newTask);

        // Reset form
        setTaskTitle("");
        setTaskDescription("");
        setTaskDate("");
        setAssignedTo("");
        setCategory("");
      } else {
        alert(`Employee "${assignedTo}" not found!`);
      }
    } else {
      alert("No employee data found!");
    }
  };

  return (
    <div className="p-5 bg-[#1c1c1c]">
      <h2 className="text-2xl font-bold text-white mb-4">Create New Task</h2>

      <form
        onSubmit={submitHandler}
        className="flex flex-wrap gap-4 text-white justify-between"
      >
        <div className="flex-1 min-w-[200px]">
          <h3 className="mb-2 font-semibold">Task Title</h3>
          <input
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            className="w-full bg-transparent border-2 border-gray-700 text-white placeholder-gray-400 p-2 rounded focus:outline-none focus:border-blue-500"
            type="text"
            placeholder="Make a UI Design"
            required
          />
        </div>

        <div className="flex-1 min-w-[200px]">
          <h3 className="mb-2 font-semibold">Date</h3>
          <input
            value={taskDate}
            onChange={(e) => setTaskDate(e.target.value)}
            className="w-full bg-transparent border-2 border-gray-700 text-white p-2 rounded focus:outline-none focus:border-blue-500"
            type="date"
            required
          />
        </div>

        <div className="flex-1 min-w-[200px]">
          <h3 className="mb-2 font-semibold">Assign To</h3>
          <input
            value={assignedTo}
            onChange={(e) => setAssignedTo(e.target.value)}
            className="w-full bg-transparent border-2 border-gray-700 text-white placeholder-gray-400 p-2 rounded focus:outline-none focus:border-blue-500"
            type="text"
            placeholder="Employee first name (e.g., Rajesh)"
            required
          />
        </div>

        <div className="flex-1 min-w-[200px]">
          <h3 className="mb-2 font-semibold">Category</h3>
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-transparent border-2 border-gray-700 text-white placeholder-gray-400 p-2 rounded focus:outline-none focus:border-blue-500"
            type="text"
            placeholder="design, dev, etc"
            required
          />
        </div>

        <div className="w-full">
          <h3 className="mb-2 font-semibold">Description</h3>
          <textarea
            value={taskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
            className="w-full bg-transparent border-2 border-gray-700 text-white placeholder-gray-400 p-2 rounded focus:outline-none focus:border-blue-500 resize-none"
            rows="4"
            placeholder="Enter task description"
            required
          ></textarea>
        </div>

        <div className="w-full flex justify-center mt-4">
          <button
            type="submit"
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-8 rounded transition-colors"
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
