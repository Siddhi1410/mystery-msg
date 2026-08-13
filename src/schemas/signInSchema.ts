import { z } from 'zod'

export const signInSchema = z.object({
  identifier: z.string(),       // or we can say email
  password: z.string(),
});