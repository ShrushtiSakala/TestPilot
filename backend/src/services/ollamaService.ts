export const generateTestCases = async (
  requirement: string
): Promise<string> => {

  const prompt = `
    Act as a software QA engineer.

    Generate 2 test cases for the following requirement:

    ${requirement}

    Include positive, negative and boundary scenarios.
    Provide a title and expected result for each test case.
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
      }),
    }
  );

  console.log('Response received from Ollama');
  if (!response.ok) {
    throw new Error('Ollama request failed');
  }

  const data = await response.json();

  if (typeof data.response !== 'string') {
    throw new Error('Invalid Ollama response');
  }

  return data.response;
};