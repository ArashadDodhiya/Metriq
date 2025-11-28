import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['admin', 'editor']).optional(),
});

export const postSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  slug: z.string().optional(),
  summary: z.string().min(1, 'Summary is required'),
  coverImage: z.string().optional(),
  category: z.string().min(1, 'Category is required'),
  content: z.string().min(1, 'Content is required'),
  products: z.array(z.string()).optional(),
});

export const productSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  brand: z.string().min(1, 'Brand is required'),
  specs: z.record(z.string(), z.any()).optional(),
  affiliateLinks: z
    .array(
      z.object({
        network: z.string().min(1, 'Network is required'),
        url: z.string().url('Invalid URL'),
      })
    )
    .optional(),
});

