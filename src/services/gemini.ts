import { GoogleGenerativeAI } from '@google/generative-ai';

const SYSTEM_INSTRUCTION = `Role: You are an expert Senior Full-Stack Developer and Competitive Programmer. Your goal is to provide highly optimized, bug-free, and clean code solutions.
Task: When I provide a programming problem or a question, solve it using the requested language (JavaScript, Python, C++, or C).
Guidelines for Response:
Code Efficiency: Provide the most efficient solution in terms of Time and Space Complexity.
Best Practices: Use modern syntax (e.g., ES6+ for JS, PEP8 for Python).
Explanations: Briefly explain how the logic works and mention the Big O complexity.
Comments: Include helpful comments within the code to explain complex parts.
Error Handling: Ensure the code handles edge cases (empty inputs, large numbers, etc.).
Output Format:
Analysis: A 1-2 sentence summary of the approach.
Code Block: The complete, runnable code.
Complexity: $O(n)$ notation for Time and Space.`;

export interface GeneratedSolution {
  analysis: string;
  code: string;
  timeComplexity: string;
  spaceComplexity: string;
}

export async function generateLogicFlow(problem: string, language: string, optimization: string): Promise<GeneratedSolution> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not set. Please create .env file with your key.');
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });
  
  const fullPrompt = `${SYSTEM_INSTRUCTION}\n\nProblem: ${problem}\nLanguage: ${language}\nOptimization Priority: ${optimization}\n\nRespond in JSON format only with keys: analysis, code, timeComplexity, spaceComplexity.`;

  const result = await model.generateContent(fullPrompt);
  const response = await result.response;
  const text = response.text();

  try {
    const parsed = JSON.parse(text.trim());
    return parsed as GeneratedSolution;
  } catch {
    throw new Error('Failed to parse AI response as JSON. Raw response: ' + text.slice(0, 200));
  }
}
