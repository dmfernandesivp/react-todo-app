import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../stores/store";
import type { TodoItem } from "../types/TodoItem";
import TodoItemComponent from "./TodoItemComponent";
import { deleteTodo, toggleTodo } from "../features/todos/todosSlice";

type TodoListProps = {
  todos: TodoItem[];
};

const TodoList = ({ todos }: TodoListProps) => {
  const dispatch: AppDispatch = useDispatch();

  const { loading } = useSelector((state: RootState) => state.todos);

  const onToggle = (id: string) => dispatch(toggleTodo(id));
  const onDelete = (id: string) => dispatch(deleteTodo(id));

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
