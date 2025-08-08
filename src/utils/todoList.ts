import type { TodoItem } from "../types/TodoItem";

const todoJson = [
    {
      "id": "4db28294-1676-42a1-8896-15cb7d568963",
      "title": "Complete project documentation",
      "description": "Write comprehensive documentation for the new project",
      "isCompleted": false,
      "priorityLevel": "Low",
      "dueDate": "2025-08-11T03:13:58.7833333",
      "createdAt": "2025-08-08T03:13:58.7833333",
      "updatedAt": "2025-08-08T03:13:58.7833333"
    },
    {
      "id": "6b6cdddd-532f-428a-ba4e-1db998e757f5",
      "title": "Buy groceries",
      "description": "Milk, bread, eggs, and vegetables",
      "isCompleted": false,
      "priorityLevel": "Low",
      "dueDate": "2025-08-09T03:13:58.7833333",
      "createdAt": "2025-08-08T03:13:58.7833333",
      "updatedAt": "2025-08-08T03:13:58.7833333"
    },
    {
      "id": "1485856f-7b96-4028-b8e1-2a40dfbc3eef",
      "title": "Exercise for 30 minutes",
      "description": "Go for a run or do home workout",
      "isCompleted": true,
      "priorityLevel": "Low",
      "dueDate": "2025-08-08T03:13:58.7833333",
      "createdAt": "2025-08-08T03:13:58.7833333",
      "updatedAt": "2025-08-08T03:13:58.7833333"
    },
    {
      "id": "f05cefa5-7fb6-4804-86c4-5f67889fd20a",
      "title": "Fix authentication bug",
      "description": "Investigate and fix the login issue reported by users",
      "isCompleted": false,
      "priorityLevel": "Low",
      "dueDate": "2025-08-07T03:13:58.7833333",
      "createdAt": "2025-08-08T03:13:58.7833333",
      "updatedAt": "2025-08-08T03:13:58.7833333"
    },
    {
      "id": "61fe6da0-b1cc-48df-b370-61c731758599",
      "title": "Clean up workspace",
      "description": "Organize desk and computer files",
      "isCompleted": false,
      "priorityLevel": "Low",
      "dueDate": "2025-08-08T03:13:58.7833333",
      "createdAt": "2025-08-08T03:13:58.7833333",
      "updatedAt": "2025-08-08T03:13:58.7833333"
    },
    {
      "id": "759d097e-9168-41b0-bad3-8c849bbf870f",
      "title": "Review code changes",
      "description": "Review pull requests from team members",
      "isCompleted": true,
      "priorityLevel": "Low",
      "dueDate": "2025-08-08T03:13:58.7833333",
      "createdAt": "2025-08-08T03:13:58.7833333",
      "updatedAt": "2025-08-08T03:13:58.7833333"
    },
    {
      "id": "b38dffb9-54c5-4e5e-8f69-985ff3593424",
      "title": "Plan weekend trip",
      "description": "Research destinations and book accommodation",
      "isCompleted": false,
      "priorityLevel": "Low",
      "dueDate": "2025-08-13T03:13:58.7833333",
      "createdAt": "2025-08-08T03:13:58.7833333",
      "updatedAt": "2025-08-08T03:13:58.7833333"
    },
    {
      "id": "a144329d-b91a-4eeb-a94a-b74ddb98be6e",
      "title": "Update resume",
      "description": "Add recent projects and skills to resume",
      "isCompleted": true,
      "priorityLevel": "Low",
      "dueDate": "2025-08-08T03:13:58.7833333",
      "createdAt": "2025-08-08T03:13:58.7833333",
      "updatedAt": "2025-08-08T03:13:58.7833333"
    },
    {
      "id": "164bfc73-4021-4db1-bed3-cf4fed3f3bd3",
      "title": "Read technical article",
      "description": "Read about clean architecture patterns",
      "isCompleted": false,
      "priorityLevel": "Low",
      "dueDate": "2025-08-18T03:13:58.7833333",
      "createdAt": "2025-08-08T03:13:58.7833333",
      "updatedAt": "2025-08-08T03:13:58.7833333"
    },
    {
      "id": "dd49d03d-7db9-47c4-b913-d53764a21999",
      "title": "Call dentist for appointment",
      "description": "Schedule regular checkup appointment",
      "isCompleted": false,
      "priorityLevel": "Low",
      "dueDate": "2025-08-15T03:13:58.7833333",
      "createdAt": "2025-08-08T03:13:58.7833333",
      "updatedAt": "2025-08-08T03:13:58.7833333"
    }
  ]

  const todoList = JSON.parse(JSON.stringify(todoJson)) as TodoItem[];

  export default todoList;