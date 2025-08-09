import type { TodoItem } from "../types/TodoItem";
import TodoItemComponent from "./TodoItemComponent";

type TodoListProps = {
  todos: TodoItem[];
  loading: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

const TodoList = ({ todos, loading, onToggle, onDelete }: TodoListProps) => {
  if (loading) {
    <div className="loading-container">
      <div className="loading-spinner"></div>
      <p className="loading-text">Loading todos...</p>
    </div>;
  }
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <p>{"No todos yet. Add one above!"}</p>
      </div>
    );
  }

  return (
    <div>
      {todos.map((todo) => (
        <TodoItemComponent
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TodoList;
