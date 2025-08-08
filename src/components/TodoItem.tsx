import React from "react";

import "../App.css";
import type { Todo } from "../types/types";

interface Props {
  todo: Todo;
  onToggle: () => void;
  onDelete: () => void;
}

const TodoItem: React.FC<Props> = ({ todo, onToggle, onDelete }) => {
  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <span onClick={onToggle}>{todo.text}</span>
      <button className="delete-btn" onClick={onDelete}>
        X
      </button>
    </div>
  );
};

export default TodoItem;
