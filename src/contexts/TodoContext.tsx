import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  type ReactNode,
} from "react";
import { getAllTodos } from "../api/todoService";
import type { TodoItem } from "../types/TodoItem";

interface TodoState {
  todos: TodoItem[];
  loading: boolean;
}

type Action =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_TODOS"; payload: TodoItem[] }
  | { type: "ADD_TODO"; payload: { title: string; description?: string } }
  | { type: "TOGGLE_TODO"; payload: string }
  | { type: "DELETE_TODO"; payload: string };

interface TodoContextType extends TodoState {
  addTodo: (title: string, description?: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
}

const initialState: TodoState = {
  todos: [],
  loading: true,
};

const todoReducer = (state: TodoState, action: Action): TodoState => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_TODOS":
      return { ...state, todos: action.payload, loading: false };
    case "ADD_TODO":
      const newTodo: TodoItem = {
        id: Date.now().toString(),
        title: action.payload.title,
        description: action.payload.description,
        isCompleted: false,
        priorityLevel: "Medium",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      return { ...state, todos: [...state.todos, newTodo] };
    case "TOGGLE_TODO":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? { ...todo, isCompleted: !todo.isCompleted }
            : todo
        ),
      };
    case "DELETE_TODO":
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };
    default:
      return state;
  }
};

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export const TodoProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  useEffect(() => {
    const loadTodos = async () => {
      dispatch({ type: "SET_LOADING", payload: true });
      try {
        const fetchedTodos = await getAllTodos();
        dispatch({ type: "SET_TODOS", payload: fetchedTodos });
      } catch (error) {
        console.error("Error loading todos:", error);
        dispatch({ type: "SET_LOADING", payload: false });
      }
    };

    loadTodos();
  }, []);

  const addTodo = (title: string, description?: string) => {
    dispatch({ type: "ADD_TODO", payload: { title, description } });
  };

  const toggleTodo = (id: string) => {
    dispatch({ type: "TOGGLE_TODO", payload: id });
  };

  const deleteTodo = (id: string) => {
    dispatch({ type: "DELETE_TODO", payload: id });
  };

  const value = {
    todos: state.todos,
    loading: state.loading,
    addTodo,
    toggleTodo,
    deleteTodo,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

export const useTodos = () => {
  const context = useContext(TodoContext);
  if (context === undefined) {
    throw new Error("useTodos must be used within a TodoProvider");
  }
  return context;
};
