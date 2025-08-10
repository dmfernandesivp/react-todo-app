import { createSlice, createAsyncThunk, type PayloadAction,  } from "@reduxjs/toolkit";
import type { TodoItem } from "../../types/TodoItem";
import { getAllTodos } from "../../api/todoService";


interface TodosState {
  todos: TodoItem[];
  loading: 'idle' | 'pending' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: TodosState = {
  todos: [],
  loading: 'idle',
  error: null,
};

export const fetchTodos = createAsyncThunk('todos/fetchTodos', async () => {
  const response = await getAllTodos();
  return response;
});

const todosSlice = createSlice({
  name: 'todos', 
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<{ title: string; description?: string }>) => {
      const newTodo: TodoItem = {
        id: Date.now().toString(),
        title: action.payload.title,
        description: action.payload.description,
        isCompleted: false,
        priorityLevel: 'Medium',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      state.todos.push(newTodo);
    },
    toggleTodo: (state, action: PayloadAction<string>) => {
      const todo = state.todos.find(t => t.id === action.payload);
      if (todo) {
        todo.isCompleted = !todo.isCompleted;
      }
    },
    deleteTodo: (state, action: PayloadAction<string>) => {
      state.todos = state.todos.filter(t => t.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.loading = 'pending';
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action: PayloadAction<TodoItem[]>) => {
        state.loading = 'succeeded';
        state.todos = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = 'failed';
        state.error = action.error.message || 'Failed to fetch todos';
      });
  },
});

export const { addTodo, toggleTodo, deleteTodo } = todosSlice.actions;
export default todosSlice.reducer;