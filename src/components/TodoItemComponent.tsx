import React from "react";
import type { TodoItem } from "../types/TodoItem";
import { Check, Trash2 } from "lucide-react";

type TodoItemcomponentProps = {
  todo: TodoItem;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

const TodoItemComponent = ({
  todo,
  onToggle,
  onDelete,
}: TodoItemcomponentProps) => {
  return (
    <div
      className={`todo-item ${todo?.isCompleted ? "todo-item-completed" : ""}`}
    >
      <button
        onClick={() => onToggle(todo.id)}
        className={`todo-toggle ${
          todo?.isCompleted ? "todo-toggle-completed" : ""
        }`}
      >
        {todo.isCompleted && <Check size={16} />}
      </button>

      <div className="todo-content">
        <h3
          className={`todo-title ${
            todo.isCompleted ? "todo-title-completed" : ""
          }`}
        >
          {todo.title}
        </h3>
        {todo.description && (
          <p
            className={`todo-description ${
              todo.isCompleted ? "todo-description-completed" : ""
            }`}
          >
            {todo.description}
          </p>
        )}
      </div>

      <button onClick={() => onDelete(todo.id)} className="todo-delete">
        <Trash2 size={18} />
      </button>
    </div>
  );
};

export default TodoItemComponent;
