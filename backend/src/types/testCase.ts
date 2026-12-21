import { z } from 'zod';

export const TestCaseSchema = z.object({
  id: z.string().min(1),

  title: z.string().min(1),

  type: z.enum([
    'positive',
    'negative',
    'boundary'
  ]),

  steps: z.array(z.string().min(1)).min(1),

  expectedResult: z.string().min(1)
});

export const TestCaseResponseSchema = z.object({
  testCases: z.array(TestCaseSchema).length(2)
});

export type TestCase = z.infer<typeof TestCaseSchema>;