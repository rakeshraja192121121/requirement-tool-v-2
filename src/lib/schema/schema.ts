import { z } from 'zod';

export const domainSearchSchema = z.object({
  domain: z.string().min(4).max(63),
});

export const userSchema = z.object({
  username: z.string().min(3).max(20),
  password: z.string().min(8).max(64),
  confirmPassword: z.string().min(8).max(64),
  firstName: z.string().min(1).max(50),
  lastName: z.string().min(1).max(50),
  email: z.string().email(),
});

