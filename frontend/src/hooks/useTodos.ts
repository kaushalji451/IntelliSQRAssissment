import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/client';
import { TodoSchema, TodosSchema } from '../schemas/todo';

//  Fetch all todos
export const useTodos = () => {
  return useQuery({
    queryKey: ['todos'],
    queryFn: async () => {
      const res = await api.get('/todos');
      return TodosSchema.parse(res.data);
    },
  });
};

// Create a new todo
export const useCreateTodo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { title: string; description?: string }) => api.post('/todos', data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  });
};

// Update an existing todo
export const useUpdateTodo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => api.put(`/todos/${id}`, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  });
};

// Delete a todo
export const useDeleteTodo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.delete(`/todos/${id}`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  });
};

// Toggle todo completion
export const useToggleTodo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.patch(`/todos/${id}/toggle`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  });
};