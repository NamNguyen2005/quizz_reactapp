import { Question } from '../types/quiz';

export const sampleQuestions: Question[] = [
  {
    id: '1',
    question: 'What is the capital of Vietnam?',
    type: 'multiple-choice',
    difficulty: 'easy',
    options: ['Ho Chi Minh City', 'Hanoi', 'Da Nang', 'Hue'],
    correctAnswer: 1
  },
  {
    id: '2',
    question: 'Which programming language is primarily used for web development?',
    type: 'multiple-choice',
    difficulty: 'easy',
    options: ['Python', 'Java', 'JavaScript', 'C++'],
    correctAnswer: 2
  },
  {
    id: '3',
    question: 'What does HTML stand for?',
    type: 'multiple-choice',
    difficulty: 'easy',
    options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlink and Text Markup Language'],
    correctAnswer: 0
  },
  {
    id: '4',
    question: 'Which CSS property is used to change the text color of an element?',
    type: 'multiple-choice',
    difficulty: 'easy',
    options: ['background-color', 'color', 'text-color', 'font-color'],
    correctAnswer: 1
  },
  {
    id: '5',
    question: 'What is the result of 2 + 2 * 3?',
    type: 'multiple-choice',
    difficulty: 'medium',
    options: ['8', '12', '10', '6'],
    correctAnswer: 0
  },
  {
    id: '6',
    question: 'In React, what is JSX?',
    type: 'multiple-choice',
    difficulty: 'medium',
    options: ['JavaScript XML', 'Java Syntax Extension', 'JSON Extended', 'JavaScript eXtended'],
    correctAnswer: 0
  },
  {
    id: '7',
    question: 'Which HTTP method is typically used to retrieve data?',
    type: 'multiple-choice',
    difficulty: 'medium',
    options: ['POST', 'PUT', 'GET', 'DELETE'],
    correctAnswer: 2
  },
  {
    id: '8',
    question: 'What does API stand for?',
    type: 'multiple-choice',
    difficulty: 'medium',
    options: ['Application Programming Interface', 'Advanced Programming Interface', 'Application Process Interface', 'Advanced Process Interface'],
    correctAnswer: 0
  },
  {
    id: '9',
    question: 'Which database is known as a NoSQL database?',
    type: 'multiple-choice',
    difficulty: 'medium',
    options: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite'],
    correctAnswer: 2
  },
  {
    id: '10',
    question: 'What is the time complexity of binary search?',
    type: 'multiple-choice',
    difficulty: 'hard',
    options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
    correctAnswer: 1
  },
  {
    id: '11',
    question: 'Which design pattern is commonly used in React for state management?',
    type: 'multiple-choice',
    difficulty: 'hard',
    options: ['Singleton', 'Observer', 'Factory', 'Flux/Redux'],
    correctAnswer: 3
  },
  {
    id: '12',
    question: 'What is closure in JavaScript?',
    type: 'multiple-choice',
    difficulty: 'hard',
    options: ['A function that returns another function', 'A function that has access to variables in its outer scope', 'A method to close browser windows', 'A way to end JavaScript execution'],
    correctAnswer: 1
  },
  {
    id: '13',
    question: 'Which sorting algorithm has the best average time complexity?',
    type: 'multiple-choice',
    difficulty: 'hard',
    options: ['Bubble Sort', 'Selection Sort', 'Quick Sort', 'Insertion Sort'],
    correctAnswer: 2
  },
  {
    id: '14',
    question: 'What is the difference between let and var in JavaScript?',
    type: 'multiple-choice',
    difficulty: 'medium',
    options: ['No difference', 'let has block scope, var has function scope', 'var has block scope, let has function scope', 'let is older than var'],
    correctAnswer: 1
  },
  {
    id: '15',
    question: 'Which CSS framework is known for utility-first approach?',
    type: 'multiple-choice',
    difficulty: 'medium',
    options: ['Bootstrap', 'Foundation', 'Tailwind CSS', 'Bulma'],
    correctAnswer: 2
  },
  {
    id: '16',
    question: 'What does SQL stand for?',
    type: 'multiple-choice',
    difficulty: 'easy',
    options: ['Structured Query Language', 'Sequential Query Language', 'Standard Query Language', 'System Query Language'],
    correctAnswer: 0
  },
  {
    id: '17',
    question: 'Which company developed TypeScript?',
    type: 'multiple-choice',
    difficulty: 'easy',
    options: ['Google', 'Facebook', 'Microsoft', 'Apple'],
    correctAnswer: 2
  },
  {
    id: '18',
    question: 'What is the default port for HTTP?',
    type: 'multiple-choice',
    difficulty: 'easy',
    options: ['80', '443', '8080', '3000'],
    correctAnswer: 0
  },
  {
    id: '19',
    question: 'Which Git command is used to create a new branch?',
    type: 'multiple-choice',
    difficulty: 'easy',
    options: ['git new branch', 'git branch', 'git create branch', 'git make branch'],
    correctAnswer: 1
  },
  {
    id: '20',
    question: 'What is the purpose of useEffect hook in React?',
    type: 'multiple-choice',
    difficulty: 'medium',
    options: ['To manage state', 'To handle side effects', 'To create components', 'To handle events'],
    correctAnswer: 1
  },
  {
    id: '21',
    question: 'Which data structure follows LIFO principle?',
    type: 'multiple-choice',
    difficulty: 'medium',
    options: ['Queue', 'Stack', 'Array', 'Linked List'],
    correctAnswer: 1
  },
  {
    id: '22',
    question: 'What is the difference between == and === in JavaScript?',
    type: 'multiple-choice',
    difficulty: 'medium',
    options: ['No difference', '== checks type, === doesn\'t', '=== checks type and value, == only checks value', 'They are the same operator'],
    correctAnswer: 2
  },
  {
    id: '23',
    question: 'Which HTTP status code indicates "Not Found"?',
    type: 'multiple-choice',
    difficulty: 'easy',
    options: ['200', '404', '500', '301'],
    correctAnswer: 1
  },
  {
    id: '24',
    question: 'What is Docker used for?',
    type: 'multiple-choice',
    difficulty: 'medium',
    options: ['Version control', 'Containerization', 'Database management', 'Web hosting'],
    correctAnswer: 1
  },
  {
    id: '25',
    question: 'Which algorithm is used for finding shortest path in weighted graphs?',
    type: 'multiple-choice',
    difficulty: 'hard',
    options: ['BFS', 'DFS', 'Dijkstra\'s Algorithm', 'Linear Search'],
    correctAnswer: 2
  },
  {
    id: '26',
    question: 'What is Big O notation used for?',
    type: 'multiple-choice',
    difficulty: 'hard',
    options: ['Measuring code readability', 'Analyzing algorithm complexity', 'Debugging code', 'Code documentation'],
    correctAnswer: 1
  },
  {
    id: '27',
    question: 'Which principle states that software entities should be open for extension but closed for modification?',
    type: 'multiple-choice',
    difficulty: 'hard',
    options: ['Single Responsibility', 'Open/Closed Principle', 'Liskov Substitution', 'Interface Segregation'],
    correctAnswer: 1
  },
  {
    id: '28',
    question: 'What is a hash collision?',
    type: 'multiple-choice',
    difficulty: 'hard',
    options: ['When hash function returns null', 'When two different inputs produce same hash', 'When hash function fails', 'When hash table is full'],
    correctAnswer: 1
  },
  {
    id: '29',
    question: 'Which CSS property is used to make an element sticky?',
    type: 'multiple-choice',
    difficulty: 'medium',
    options: ['position: fixed', 'position: sticky', 'position: absolute', 'position: relative'],
    correctAnswer: 1
  },
  {
    id: '30',
    question: 'What is the virtual DOM in React?',
    type: 'multiple-choice',
    difficulty: 'medium',
    options: ['A real DOM element', 'A JavaScript representation of the real DOM', 'A database', 'A server'],
    correctAnswer: 1
  },
  {
    id: '31',
    question: 'Which pattern is Redux based on?',
    type: 'multiple-choice',
    difficulty: 'hard',
    options: ['MVC', 'MVP', 'Flux', 'Observer'],
    correctAnswer: 2
  },
  {
    id: '32',
    question: 'What is the purpose of package.json?',
    type: 'multiple-choice',
    difficulty: 'easy',
    options: ['Store project metadata and dependencies', 'Store user data', 'Store images', 'Store CSS files'],
    correctAnswer: 0
  },
  {
    id: '33',
    question: 'Which tool is used for bundling JavaScript modules?',
    type: 'multiple-choice',
    difficulty: 'medium',
    options: ['npm', 'Node.js', 'Webpack', 'Express'],
    correctAnswer: 2
  },
  {
    id: '34',
    question: 'What is the difference between synchronous and asynchronous programming?',
    type: 'multiple-choice',
    difficulty: 'medium',
    options: ['No difference', 'Sync blocks execution, async doesn\'t', 'Async blocks execution, sync doesn\'t', 'They are the same'],
    correctAnswer: 1
  },
  {
    id: '35',
    question: 'Which data structure is best for implementing LRU cache?',
    type: 'multiple-choice',
    difficulty: 'hard',
    options: ['Array', 'Linked List', 'Hash Table + Doubly Linked List', 'Stack'],
    correctAnswer: 2
  },
  {
    id: '36',
    question: 'What is the space complexity of merge sort?',
    type: 'multiple-choice',
    difficulty: 'hard',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
    correctAnswer: 2
  },
  {
    id: '37',
    question: 'Which HTTP method is idempotent?',
    type: 'multiple-choice',
    difficulty: 'hard',
    options: ['POST', 'GET', 'PATCH', 'All of the above'],
    correctAnswer: 1
  },
  {
    id: '38',
    question: 'What is the main advantage of using TypeScript over JavaScript?',
    type: 'multiple-choice',
    difficulty: 'medium',
    options: ['Better performance', 'Type safety', 'Smaller file size', 'Easier syntax'],
    correctAnswer: 1
  },
  {
    id: '39',
    question: 'Explain the concept of hoisting in JavaScript and provide an example.',
    type: 'essay',
    difficulty: 'hard',
    correctAnswer: 'Hoisting is a JavaScript mechanism where variables and function declarations are moved to the top of their containing scope during compilation phase.'
  },
  {
    id: '40',
    question: 'Describe the differences between REST and GraphQL APIs.',
    type: 'essay',
    difficulty: 'hard',
    correctAnswer: 'REST uses multiple endpoints and HTTP methods, while GraphQL uses a single endpoint with flexible queries.'
  }
];