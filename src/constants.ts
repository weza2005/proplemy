export interface Problem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  description: string;
  executionTime?: string;
  memory?: string;
}

export const PROBLEMS: Problem[] = [
  {
    id: 'two-sum',
    title: 'Two Sum',
    difficulty: 'Easy',
    category: 'Array Hashing',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
    executionTime: '12ms',
    memory: '14.2mb'
  },
  {
    id: 'dijkstra',
    title: "Dijkstra's Shortest Path Matrix",
    difficulty: 'Hard',
    category: 'Graph Theory',
    description: 'Implement an optimized shortest path algorithm for a weighted sparse matrix representing an urban power grid.'
  },
  {
    id: 'valid-palindrome',
    title: 'Valid Palindrome Structure',
    difficulty: 'Easy',
    category: 'Strings',
    description: 'Detect if a given sequence of characters maintains structural symmetry across its axis.'
  },
  {
    id: 'balanced-binary',
    title: 'Balanced Binary Symmetry',
    difficulty: 'Medium',
    category: 'Trees',
    description: 'Determine if a binary tree is height-balanced across all recursive sub-architectures.'
  },
  {
    id: 'register-overflow',
    title: 'Low-Level Register Overflow',
    difficulty: 'Hard',
    category: 'Bitmasks',
    description: 'Simulate hardware register states using bitwise operations to prevent buffer overflow.'
  }
];
