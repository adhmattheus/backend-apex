import { UserSchema } from '@/domain/entities/user';
import z from 'zod';

export const ProductSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  price: z.number(),
  stock: z.number(),
  createdAt: z.date(),
  updatedAt: z.date().nullable(),
  createdBy: UserSchema.nullish(),
});

export type Product = z.infer<typeof ProductSchema>;
