import { useEffect, useMemo, useState } from "react";
import TodoList from "./components/TodoList";
import Searchbox from "./components/Searchbox";
import AddTodo from "./components/AddTodo";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./stores/store";
import { fetchTodos } from "./features/todos/todosSlice";

const App = () => {
  const dispatch: AppDispatch = useDispatch();

  const { todos, loading } = useSelector((state: RootState) => state.todos);

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (loading === "idle") {
      dispatch(fetchTodos());
    }
  }, [loading, dispatch]);

  const handleSearch = (search: string) => {
    setSearchTerm(search);
  };

  const filteredTodos = useMemo(() => {
    return todos.filter(
      (todo) =>
        todo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        todo.description?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [todos, searchTerm]);

  return (
    <div className="app-container">
      <AddTodo />
      <Searchbox searchTerm={searchTerm} onSearchchange={handleSearch} />
      <TodoList todos={filteredTodos} />
    </div>
  );
};

export default App;
