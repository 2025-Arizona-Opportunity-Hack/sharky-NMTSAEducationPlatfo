export interface Course {
  id: string;
  title: string;
  description: string;
  color: string;
  progress: number;
  instructor: string;
}

export interface Material {
  id: string;
  title: string;
  type: 'document' | 'video' | 'image' | 'pdf' | 'text';
  url?: string;
  content?: string;
  duration?: string;
  order: number;
}

export const courses: Course[] = [
  {
    id: '1',
    title: 'Introduction to Web Development',
    description: 'Learn the fundamentals of HTML, CSS, and JavaScript',
    color: 'bg-blue-500',
    progress: 65,
    instructor: 'Dr. Sarah Johnson',
  },
  {
    id: '2',
    title: 'Data Structures and Algorithms',
    description: 'Master essential computer science concepts',
    color: 'bg-purple-500',
    progress: 40,
    instructor: 'Prof. Michael Chen',
  },
  {
    id: '3',
    title: 'Digital Marketing Fundamentals',
    description: 'Learn modern marketing strategies and tactics',
    color: 'bg-green-500',
    progress: 80,
    instructor: 'Emma Williams',
  },
  {
    id: '4',
    title: 'Machine Learning Basics',
    description: 'Introduction to AI and machine learning concepts',
    color: 'bg-orange-500',
    progress: 25,
    instructor: 'Dr. James Rodriguez',
  },
  {
    id: '5',
    title: 'Graphic Design Principles',
    description: 'Create stunning visual designs',
    color: 'bg-pink-500',
    progress: 90,
    instructor: 'Lisa Anderson',
  },
  {
    id: '6',
    title: 'Business Strategy',
    description: 'Develop winning business strategies',
    color: 'bg-indigo-500',
    progress: 50,
    instructor: 'Robert Thompson',
  },
];

export const courseMaterials: Record<string, Material[]> = {
  '1': [
    {
      id: '1-1',
      title: 'Welcome to Web Development',
      type: 'video',
      url: 'https://example.com/video1',
      duration: '10:24',
      order: 1,
    },
    {
      id: '1-2',
      title: 'Course Syllabus',
      type: 'pdf',
      url: 'https://example.com/syllabus.pdf',
      order: 2,
    },
    {
      id: '1-3',
      title: 'HTML Basics',
      type: 'text',
      content: `# HTML Basics

HTML (HyperText Markup Language) is the standard markup language for creating web pages.

## Key Concepts:
- Elements and Tags
- Attributes
- Document Structure
- Semantic HTML

Start with the basic structure and build from there!`,
      order: 3,
    },
    {
      id: '1-4',
      title: 'CSS Fundamentals Tutorial',
      type: 'video',
      url: 'https://example.com/video2',
      duration: '15:30',
      order: 4,
    },
    {
      id: '1-5',
      title: 'Project Requirements',
      type: 'document',
      url: 'https://example.com/requirements.doc',
      order: 5,
    },
    {
      id: '1-6',
      title: 'CSS Selectors Cheat Sheet',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800',
      order: 6,
    },
  ],
  '2': [
    {
      id: '2-1',
      title: 'Introduction to Algorithms',
      type: 'video',
      url: 'https://example.com/video3',
      duration: '20:15',
      order: 1,
    },
    {
      id: '2-2',
      title: 'Big O Notation Explained',
      type: 'text',
      content: `# Understanding Big O Notation

Big O notation describes the performance of an algorithm.

## Common Time Complexities:
- O(1) - Constant time
- O(log n) - Logarithmic time
- O(n) - Linear time
- O(n²) - Quadratic time

Understanding these helps you write efficient code.`,
      order: 2,
    },
    {
      id: '2-3',
      title: 'Array Operations Guide',
      type: 'pdf',
      url: 'https://example.com/arrays.pdf',
      order: 3,
    },
    {
      id: '2-4',
      title: 'Linked Lists Visualization',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800',
      order: 4,
    },
  ],
  '3': [
    {
      id: '3-1',
      title: 'Digital Marketing Overview',
      type: 'video',
      url: 'https://example.com/video4',
      duration: '12:45',
      order: 1,
    },
    {
      id: '3-2',
      title: 'SEO Best Practices',
      type: 'document',
      url: 'https://example.com/seo.doc',
      order: 2,
    },
    {
      id: '3-3',
      title: 'Social Media Strategy Template',
      type: 'pdf',
      url: 'https://example.com/social.pdf',
      order: 3,
    },
  ],
  '4': [
    {
      id: '4-1',
      title: 'What is Machine Learning?',
      type: 'video',
      url: 'https://example.com/video5',
      duration: '18:20',
      order: 1,
    },
    {
      id: '4-2',
      title: 'Linear Regression Explained',
      type: 'text',
      content: `# Linear Regression

Linear regression is a fundamental machine learning algorithm.

## Key Points:
- Predicts continuous values
- Uses a linear equation
- Minimizes error through optimization
- Foundation for more complex models

Practice with real datasets to understand better!`,
      order: 2,
    },
  ],
  '5': [
    {
      id: '5-1',
      title: 'Design Principles Introduction',
      type: 'video',
      url: 'https://example.com/video6',
      duration: '14:10',
      order: 1,
    },
    {
      id: '5-2',
      title: 'Color Theory Guide',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
      order: 2,
    },
  ],
  '6': [
    {
      id: '6-1',
      title: 'Strategic Planning Framework',
      type: 'pdf',
      url: 'https://example.com/strategy.pdf',
      order: 1,
    },
    {
      id: '6-2',
      title: 'Case Study: Tech Startup Success',
      type: 'document',
      url: 'https://example.com/case.doc',
      order: 2,
    },
  ],
};
