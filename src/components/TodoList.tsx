import { useTodos } from "../contexts/TodoContext";
import type { TodoItem } from "../types/TodoItem";
import TodoItemComponent from "./TodoItemComponent";

type TodoListProps = {
  todos: TodoItem[];
};

const TodoList = ({ todos }: TodoListProps) => {
  const { loading, toggleTodo, deleteTodo } = useTodos();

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
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />
      ))}
    </div>
  );
};

export default TodoList;
