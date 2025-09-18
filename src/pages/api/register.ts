// pages/api/register.ts

//Example request for using Zod for validation in Nexus API routes
import { userSchema } from '@/lib/schema/schema';
import type { NextApiRequest, NextApiResponse } from 'next';
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).end();
  }

  const result = userSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({ errors: result.error.flatten() });
  }

  const user = result.data;
  // ✅ user is now fully validated
  return res.status(200).json({ message: 'User registered', user });
}
