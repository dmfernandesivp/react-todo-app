export type Priority = 'Low' | 'Medium' | 'High' 

export type TodoItem = {
    id: string;
    title: string;
    description?: string;
    isCompleted: boolean;
    priorityLevel: Priority;
    dueDate?: string;
    createdAt: string;
    updatedAt: string;
}


