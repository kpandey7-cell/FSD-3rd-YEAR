import React, { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }

    setTasks([...tasks, task]);
    setTask("");
  };

  const editTask = (index) => {
    const updatedTask = prompt("Edit your task:", tasks[index]);

    if (updatedTask !== null && updatedTask.trim() !== "") {
      const newTasks = [...tasks];
      newTasks[index] = updatedTask;
      setTasks(newTasks);
    }
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div className="container">
      <h1>ToDo List</h1>

      <div className="input-box">
        <input
          type="text"
          value={task}
          placeholder="Enter your task"
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />

        <button onClick={addTask}>ADD</button>
      </div>

      <div className="task-list">
        {tasks.map((item, index) => (
          <div className="task" key={index}>
            <span>{item}</span>

            <button onClick={() => editTask(index)}>EDIT</button>

            <button onClick={() => deleteTask(index)}>DELETE</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;