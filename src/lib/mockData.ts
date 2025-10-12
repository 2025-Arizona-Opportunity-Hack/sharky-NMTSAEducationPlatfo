export interface Course {
  id: string;
  title: string;
  description: string;
  color: string;
  progress: number;
  instructor: string;
  imageUrl?: string;
  isAssigned?: boolean;
  assignedDate?: string;
  dueDate?: string;
  assignedTo?: string[];
  assignedBy?: string;
  assignedByRole?: 'admin' | 'professional';
}

export interface Assignment {
  id: string;
  courseId: string;
  assignedTo: string; // user ID
  assignedBy: string; // admin/professional ID
  assignedByRole: 'admin' | 'professional';
  assignedDate: string;
  dueDate?: string;
  status: 'assigned' | 'in-progress' | 'completed';
  progress: number;
}

export const courses: Course[] = [
  // General Courses
  {
    id: '1',
    title: 'Therapy Programs',
    description: 'The core service NMTSA offers is individualized Neurologic Music Therapy sessions. Most often, these are weekly, hour-long, one-on-one sessions with the client\'s regular NMTSA therapist.',
    color: 'bg-purple-800',
    progress: 0,
    instructor: 'NMTSA Team',
    imageUrl: '/images/media/prog1.avif',
    isAssigned: false
  },
  {
    id: '2',
    title: 'Professional Development',
    description: 'NMTSA provides the opportunity for other therapy professionals to come to our clinic for a period of consultation, collaboration, and self-study.',
    color: 'bg-purple-800',
    progress: 0,
    instructor: 'NMTSA Team',
    imageUrl: '/images/media/prog2.avif',
    isAssigned: false
  },
  {
    id: '3',
    title: 'Community Education',
    description: 'Part of NMTSA\'s mission is to provide community education and training, related to positive behavioral and communication supports, for persons with autism and other neurologic impairments.',
    color: 'bg-purple-800',
    progress: 0,
    instructor: 'NMTSA Team',
    imageUrl: '/images/media/prog3.avif',
    isAssigned: false
  },
  {
    id: '4',
    title: 'Adapted Music Lessons',
    description: 'Adapted Lessons are specialized private music lessons for individuals with disabilities. Teachers are Neurologic Music therapists who integrate therapeutic supports into the lesson to optimize learning.',
    color: 'bg-purple-800',
    progress: 0,
    instructor: 'NMTSA Team',
    imageUrl: '/images/media/prog4.avif',
    isAssigned: false
  },
  // Example of how assigned courses will look (commented out for now)
  /*
  {
    id: '5',
    title: 'Weekly Therapy Session - October',
    description: 'Your personalized therapy session including exercises and activities to practice at home.',
    color: 'bg-blue-600',
    progress: 30,
    instructor: 'Dr. Sarah Johnson',
    imageUrl: '/images/media/prog1.avif',
    isAssigned: true,
    assignedDate: '2025-10-01',
    dueDate: '2025-10-31'
  }
  */
];export interface Material {
  id: string;
  title: string;
  type: 'document' | 'video' | 'image' | 'pdf' | 'text';
  url?: string;
  content?: string;
  duration?: string;
  order: number;
}

export const courseMaterials: Record<string, Material[]> = {
  '1': [
    {
      id: '1-1',
      title: 'Introduction to Neurologic Music Therapy',
      type: 'video',
      url: 'https://example.com/nmt-intro',
      duration: '15:30',
      order: 1,
    },
    {
      id: '1-2',
      title: 'Therapy Session Guidelines',
      type: 'pdf',
      url: 'https://example.com/therapy-guidelines.pdf',
      order: 2,
    },
    {
      id: '1-3',
      title: 'Client Assessment Forms',
      type: 'document',
      url: 'https://example.com/assessment.doc',
      order: 3,
    },
  ],
  '2': [
    {
      id: '2-1',
      title: 'Professional Collaboration Opportunities',
      type: 'text',
      content: `# Professional Development at NMTSA

NMTSA welcomes therapy professionals for consultation and collaboration.

## What We Offer:
- Clinical observation opportunities
- Consultation with experienced NMT therapists
- Self-study resources
- Collaborative learning environment

Join us to expand your therapeutic skills!`,
      order: 1,
    },
    {
      id: '2-2',
      title: 'Application Process',
      type: 'pdf',
      url: 'https://example.com/pd-application.pdf',
      order: 2,
    },
  ],
  '3': [
    {
      id: '3-1',
      title: 'Community Education Overview',
      type: 'video',
      url: 'https://example.com/community-edu',
      duration: '12:20',
      order: 1,
    },
    {
      id: '3-2',
      title: 'Training Programs Available',
      type: 'document',
      url: 'https://example.com/training-programs.doc',
      order: 2,
    },
    {
      id: '3-3',
      title: 'Positive Behavioral Supports Guide',
      type: 'pdf',
      url: 'https://example.com/behavioral-supports.pdf',
      order: 3,
    },
  ],
  '4': [
    {
      id: '4-1',
      title: 'What are Adapted Music Lessons?',
      type: 'video',
      url: 'https://example.com/adapted-lessons',
      duration: '10:45',
      order: 1,
    },
    {
      id: '4-2',
      title: 'Therapeutic Integration Techniques',
      type: 'text',
      content: `# Adapted Music Lessons

Specialized private music lessons designed for individuals with disabilities.

## Key Features:
- Neurologic Music Therapist instructors
- Therapeutic supports integrated into lessons
- Individualized learning approaches
- Focus on optimizing each student's potential

Music education meets therapeutic support!`,
      order: 2,
    },
    {
      id: '4-3',
      title: 'Lesson Registration Information',
      type: 'pdf',
      url: 'https://example.com/lesson-registration.pdf',
      order: 3,
    },
  ],
};