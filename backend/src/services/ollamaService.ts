import { z } from 'zod';
import { TestCaseResponseSchema } from '../types/testCase.js';
import type { TestCase } from '../types/testCase.js';

export const generateTestCases = async (
  requirement: string
): Promise<TestCase[]> => {

  const prompt = `
  You are a software QA engineer.

  Generate exactly 2 test cases for the requirement:
  ${requirement}

  Rules:
  - First test case must be positive.
  - Second test case must be negative.
  - Use IDs TC-001 and TC-002.
  - Include clear steps and expected results.
  - Return only JSON matching the provided schema.
`;

console.log('Sending request to Ollama...');

  const response = await fetch(
    'http://localhost:11434/api/generate',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
  model: 'qwen2.5:3b',
  prompt,
  stream: false,
  format: z.toJSONSchema(TestCaseResponseSchema),
  options: {
    temperature: 0
  }
}),
    }
  );

  console.log('Response received from Ollama');
  if (!response.ok) {
    throw new Error('Ollama request failed');
  }

 const data = await response.json();

if (typeof data?.response !== 'string') {
  throw new Error('Invalid Ollama response');
}

const parsedData: unknown = JSON.parse(data.response);

const validation =
  TestCaseResponseSchema.safeParse(parsedData);

if (!validation.success) {
  console.error(validation.error.issues);

  throw new Error('AI response validation failed');
}

return validation.data.testCases; 
};