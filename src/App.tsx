import { useMemo, useState } from "react";
import TodoList from "./components/TodoList";
import Searchbox from "./components/Searchbox";
import AddTodo from "./components/AddTodo";
import { useTodos } from "./contexts/TodoContext";

const App = () => {
  const { todos } = useTodos();

  const [searchTerm, setSearchTerm] = useState("");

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
