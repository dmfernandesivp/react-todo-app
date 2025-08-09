import type { TodoItem, TodoStats } from "../types/TodoItem";

const BASE_URL = 'http://localhost:5126/api/todos'; 

export const getAllTodos = async (): Promise<TodoItem[]> => {
  const response = await fetch(BASE_URL);
  if (!response.ok) throw new Error('Failed to fetch todos');
  return response.json();
};

export const getTodoById = async (id: string): Promise<TodoItem> => {
  const response = await fetch(`${BASE_URL}/${id}`);
  if (!response.ok) throw new Error('Todo not found');
  return response.json();
};

export const getCompletedTodos = async (): Promise<TodoItem[]> => {
  const response = await fetch(`${BASE_URL}/completed`);
  if (!response.ok) throw new Error('Failed to fetch completed todos');
  return response.json();
};

export const getPendingTodos = async (): Promise<TodoItem[]> => {
  const response = await fetch(`${BASE_URL}/pending`);
  if (!response.ok) throw new Error('Failed to fetch pending todos');
  return response.json();
};

export const getTodosByPriority = async (priority: string): Promise<TodoItem[]> => {
  const response = await fetch(`${BASE_URL}/priority/${priority}`);
  if (!response.ok) throw new Error('Failed to fetch todos by priority');
  return response.json();
};

export const getTodosByCategory = async (category: string): Promise<TodoItem[]> => {
  const response = await fetch(`${BASE_URL}/category/${category}`);
  if (!response.ok) throw new Error('Failed to fetch todos by category');
  return response.json();
};

export const getTodosDueToday = async (): Promise<TodoItem[]> => {
  const response = await fetch(`${BASE_URL}/due-today`);
  if (!response.ok) throw new Error('Failed to fetch todos due today');
  return response.json();
};

export const getOverdueTodos = async (): Promise<TodoItem[]> => {
  const response = await fetch(`${BASE_URL}/overdue`);
  if (!response.ok) throw new Error('Failed to fetch overdue todos');
  return response.json();
};

export const searchTodos = async (term: string): Promise<TodoItem[]> => {
  const response = await fetch(`${BASE_URL}/search?term=${encodeURIComponent(term)}`);
  if (!response.ok) throw new Error('Failed to search todos');
  return response.json();
};

export const getCategories = async (): Promise<string[]> => {
  const response = await fetch(`${BASE_URL}/categories`);
  if (!response.ok) throw new Error('Failed to fetch categories');
  return response.json();
};

export const getTodoStats = async (): Promise<TodoStats> => {
  const response = await fetch(`${BASE_URL}/stats`);
  if (!response.ok) throw new Error('Failed to fetch todo stats');
  return response.json();
};

export const createTodo = async (todo: Partial<TodoItem>): Promise<TodoItem> => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(todo),
  });
  if (!response.ok) throw new Error('Failed to create todo');
  return response.json();
};

export const updateTodo = async (id: string, todo: TodoItem): Promise<TodoItem> => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...todo, id }),
  });
  if (!response.ok) throw new Error('Failed to update todo');
  return response.json();
};

export const toggleTodoCompletion = async (id: string): Promise<void> => {
  const response = await fetch(`${BASE_URL}/${id}/toggle`, {
    method: 'PATCH',
  });
  if (!response.ok) throw new Error('Failed to toggle todo completion');
};

export const deleteTodo = async (id: string): Promise<void> => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete todo');
};