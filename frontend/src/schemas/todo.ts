import { z } from 'zod';


// Todo schema definition
export const TodoSchema = z.object({
  _id: z.string(),
  title: z.string(),
  description: z.string().optional(),
  completed: z.boolean(),
  user: z.string(),
  createdAt: z.string(),
});

export const TodosSchema = z.array(TodoSchema);