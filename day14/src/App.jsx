import { useState } from "react";
import "./App.css";

const App = () => {
  const [task, setTask] = useState("");
  const [todoList, setTodoList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const addHandler = () => {
    if (task.trim() === "") return;

    if (editIndex !== null) {
      const updatedList = [...todoList];
      updatedList[editIndex] = task;
      setTodoList(updatedList);
      setEditIndex(null);
    } else {
      setTodoList([...todoList, task]);
    }

    setTask("");
  };

  const deleteHandler = (index) => {
    setTodoList(todoList.filter((_, i) => i !== index));

    if (editIndex === index) {
      setEditIndex(null);
      setTask("");
    } else if (editIndex !== null && editIndex > index) {
      setEditIndex(editIndex - 1);
    }
  };

  const editHandler = (index) => {
    setTask(todoList[index]);
    setEditIndex(index);
  };

  return (
    <div className="container">
      <h1>ToDo List</h1>

      <div className="input-box">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addHandler()}
        />

        <button onClick={addHandler}>
          {editIndex !== null ? "UPDATE" : "ADD"}
        </button>
      </div>

      <div className="task-list">
        {todoList.map((item, index) => (
          <div className="task" key={index}>
            <span className="task-text">{item}</span>

            <button onClick={() => editHandler(index)}>EDIT</button>

            <button onClick={() => deleteHandler(index)}>DELETE</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;