import { useState } from 'react';
import './App.css';

interface TestCase {
  id: string;
  title: string;
  type: 'positive' | 'negative' | 'boundary';
  steps: string[];
  expectedResult: string;
}

interface GenerateResponse {
  requirement: string;
  message: string;
  generatedTestCases: TestCase[];
}

function App() {
  const [requirement, setRequirement] = useState('');
  const [result, setResult] = useState<GenerateResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  
  const generateTestCases = async (): Promise<void> => {
  setLoading(true);
  setError('');
  setResult(null);

  try {
    const response = await fetch(
      'http://localhost:3001/api/generate-test-cases',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ requirement }),
      }
    );

    if (!response.ok) {
      throw new Error('Failed to generate test cases');
    }

    const data: GenerateResponse = await response.json();

    setResult(data);

  } catch (error) {
    if (error instanceof Error) {
      setError(error.message);
    } else {
      setError('An unexpected error occurred');
    }
  } finally {
    setLoading(false);
  }
};

  return (
    <main>
      <h1>TestPilot AI</h1>
      <p>AI-powered test case generation</p>

      <label htmlFor="requirement">
        Software Requirement
      </label>

      <textarea
        id="requirement"
        placeholder="Enter your software requirement..."
        value={requirement}
        onChange={(e) => setRequirement(e.target.value)}
        rows={8}
      />

      <button
  disabled={!requirement.trim() || loading}
  onClick={generateTestCases}
>
  {loading ? 'Generating...' : 'Generate Test Cases'}
</button>
{error && (
  <p role="alert" style={{ color: 'red' }}>
    {error}
  </p>
)}

      {result && (
  <section>
    <h2>API Response</h2>

    <p>Requirement: {result.requirement}</p>

    <p>Message: {result.message}</p>

    <h3>Generated Test Cases</h3>

{result.generatedTestCases.map((testCase, index) => (
  <article key={`${testCase.id}-${index}`}>

    <h3>{testCase.id} - {testCase.title}</h3>

    <p>Type: {testCase.type}</p>

    <h4>Steps</h4>

    <ol>
      {testCase.steps.map((step, index) => (
        <li key={index}>{step}</li>
      ))}
    </ol>

    <p>
      <strong>Expected Result:</strong>
      {' '}{testCase.expectedResult}
    </p>

  </article>
))}
  </section>
  
)
}
    </main>
  );
}

export default App;