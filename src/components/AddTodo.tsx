import { Plus } from "lucide-react";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../stores/store";
import { addTodo } from "../features/todos/todosSlice";

const AddTodo = () => {
  const dispatch: AppDispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      dispatch(addTodo({ title, description }));
      setTitle("");
      setDescription("");
    } else {
      alert("Title is required");
    }
  };

  return (
    <div className="add-todo-container">
      <div className="add-todo-form">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSubmit(e)}
          placeholder="Add a new todo..."
          className="add-todo-input"
        />
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSubmit(e)}
          placeholder="Add description..."
          className="add-todo-input"
        />
        <button onClick={handleSubmit} className="add-todo-button">
          <Plus size={20} />
          Add
        </button>
      </div>
    </div>
  );
};

export default AddTodo;
