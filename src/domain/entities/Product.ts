import z from 'zod';
import { UserSchema } from './user';

export const ProductSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  price: z.number(),
  stock: z.number(),
  createdAt: z.date(),
  updatedAt: z.date().nullable(),
  createdBy: UserSchema.nullish(),
});

export type Product = z.infer<typeof ProductSchema>;
