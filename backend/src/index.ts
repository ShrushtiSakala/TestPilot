import { generateTestCases } from './services/ollamaService.js';
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

app.use(cors({
  origin: 'http://localhost:5173'
}));

app.use(express.json());

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'TestPilot AI backend is running'
  });
});

app.post('/api/generate-test-cases', async (req, res) => {

  const requirement = req.body?.requirement;

  if (
    typeof requirement !== 'string' ||
    !requirement.trim()
  ) {
    return res.status(400).json({
      error: 'Requirement is required'
    });
  }

  try {
    const generatedTestCases =
      await generateTestCases(requirement);

    return res.status(200).json({
      requirement,
      message: 'Test cases generated successfully',
      generatedTestCases
    });

  } catch (error) {
    console.error(error);

    return res.status(502).json({
      error: 'Unable to generate test cases using Ollama'
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});