import React, { useEffect, useMemo, useState } from "react";
import type { TodoItem } from "./types/TodoItem";
import { getAllTodos } from "./api/todoService";
import TodoList from "./components/TodoList";
import Searchbox from "./components/Searchbox";
import AddTodo from "./components/AddTodo";

const App = () => {
  const [todos, setTodos] = useState<TodoItem[]>([]);

  const [searchTerm, setSearchTerm] = useState("");

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      setLoading(true);
      const fetchTodos = await getAllTodos();
      setTodos(fetchTodos);
    } catch (error) {
      console.error("Error loading todos:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (search: string) => {
    setSearchTerm(search);
  };

  const handleToggle = (id: string) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  };

  const handleDelete = (id: string) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  const handleAddTodo = (title: string, description?: string) => {
    const newTodo: TodoItem = {
      id: Date.now().toString(),
      title,
      description,
      isCompleted: false,
      priorityLevel: "Medium",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setTodos((prevTodos) => [...prevTodos, newTodo]);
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
      {/* Header */}
      <AddTodo onAddTodo={handleAddTodo} />
      <Searchbox searchTerm={searchTerm} onSearchchange={handleSearch} />
      {/* TodoList */}
      <TodoList
        todos={filteredTodos}
        loading={loading}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default App;
