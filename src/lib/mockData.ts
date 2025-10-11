export interface Program {
  id: string;
  title: string;
  description: string;
  color: string;
  progress: number;
  facilitator: string;
  imageUrl?: string;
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

export interface AssignedVideo {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  duration: string;
  assignedBy: string;
  assignedDate: string;
  notes?: string;
  completed: boolean;
}

export const programs: Program[] = [
  {
    id: '1',
    title: 'Therapy Programs',
    description: 'Individualized Neurologic Music Therapy sessions - weekly, hour-long, one-on-one sessions',
    color: 'bg-[#4B1548]',
    progress: 65,
    facilitator: 'NMTSA Therapist Team',
    imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80',
  },
  {
    id: '2',
    title: 'Professional Development',
    description: 'Opportunities for therapy professionals to consult, collaborate, and engage in self-study',
    color: 'bg-[#6B2264]',
    progress: 40,
    facilitator: 'Clinical Supervisors',
    imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
  },
  {
    id: '3',
    title: 'Community Education',
    description: 'Community education and training for persons with autism and other neurologic impairments',
    color: 'bg-[#E67E22]',
    progress: 80,
    facilitator: 'Education Team',
    imageUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&q=80',
  },
  {
    id: '4',
    title: 'Adapted Music Lessons',
    description: 'Specialized private music lessons integrating therapeutic supports to optimize learning',
    color: 'bg-[#D97638]',
    progress: 25,
    facilitator: 'Music Therapy Educators',
    imageUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=800&q=80',
  },
];

export const programMaterials: Record<string, Material[]> = {
  '1': [
    {
      id: '1-1',
      title: 'Introduction to Neurologic Music Therapy',
      type: 'video',
      url: 'https://example.com/video1',
      duration: '12:30',
      order: 1,
    },
    {
      id: '1-2',
      title: 'Therapy Program Overview',
      type: 'pdf',
      url: 'https://example.com/overview.pdf',
      order: 2,
    },
    {
      id: '1-3',
      title: 'Understanding NMT Techniques',
      type: 'text',
      content: `# Neurologic Music Therapy (NMT)

NMT is a research-based system of standardized clinical techniques for sensorimotor, speech/language, and cognitive training.

## Core Principles:
- Evidence-based practice
- Individualized treatment plans
- Standardized assessment protocols
- Therapeutic music interventions

Our one-on-one sessions are designed to meet each client's unique needs and goals.`,
      order: 3,
    },
    {
      id: '1-4',
      title: 'Session Structure and Goals',
      type: 'video',
      url: 'https://example.com/video2',
      duration: '18:45',
      order: 4,
    },
    {
      id: '1-5',
      title: 'Client Progress Documentation',
      type: 'document',
      url: 'https://example.com/documentation.doc',
      order: 5,
    },
    {
      id: '1-6',
      title: 'Therapeutic Interventions Guide',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800',
      order: 6,
    },
  ],
  '2': [
    {
      id: '2-1',
      title: 'Professional Consultation Overview',
      type: 'video',
      url: 'https://example.com/video3',
      duration: '15:20',
      order: 1,
    },
    {
      id: '2-2',
      title: 'Collaborative Learning Framework',
      type: 'text',
      content: `# Professional Development at NMTSA

We provide opportunities for therapy professionals to enhance their practice through consultation and collaboration.

## Program Features:
- Peer consultation sessions
- Clinical supervision
- Self-directed learning resources
- Collaborative case discussions

Join our community of dedicated professionals committed to excellence in neurologic music therapy.`,
      order: 2,
    },
    {
      id: '2-3',
      title: 'Continuing Education Credits',
      type: 'pdf',
      url: 'https://example.com/ce-credits.pdf',
      order: 3,
    },
    {
      id: '2-4',
      title: 'Supervision Schedule',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
      order: 4,
    },
  ],
  '3': [
    {
      id: '3-1',
      title: 'Community Education Programs',
      type: 'video',
      url: 'https://example.com/video4',
      duration: '16:30',
      order: 1,
    },
    {
      id: '3-2',
      title: 'Supporting Autism and Neurologic Conditions',
      type: 'document',
      url: 'https://example.com/autism-support.doc',
      order: 2,
    },
    {
      id: '3-3',
      title: 'Workshop Materials and Resources',
      type: 'pdf',
      url: 'https://example.com/workshop.pdf',
      order: 3,
    },
    {
      id: '3-4',
      title: 'Communication Strategies',
      type: 'text',
      content: `# Positive Behavioral and Communication Supports

Our community education programs provide training and support for families and caregivers.

## Topics Covered:
- Communication strategies
- Behavioral support techniques
- Sensory integration approaches
- Family-centered care

Empowering families and communities through education and collaboration.`,
      order: 4,
    },
  ],
  '4': [
    {
      id: '4-1',
      title: 'Adapted Music Lessons Introduction',
      type: 'video',
      url: 'https://example.com/video5',
      duration: '14:15',
      order: 1,
    },
    {
      id: '4-2',
      title: 'Integrating Therapeutic Supports',
      type: 'text',
      content: `# Adapted Music Lessons

Our specialized music lessons integrate therapeutic supports to help students with disabilities reach their full potential.

## Program Features:
- Individualized lesson plans
- Adaptive instruments and technology
- Multi-sensory learning approaches
- Integration of therapeutic techniques

Teachers are neurologic music therapists who understand how to optimize learning for each student.`,
      order: 2,
    },
    {
      id: '4-3',
      title: 'Instrument Adaptations Guide',
      type: 'pdf',
      url: 'https://example.com/adaptations.pdf',
      order: 3,
    },
    {
      id: '4-4',
      title: 'Student Progress Examples',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=800',
      order: 4,
    },
  ],
};

export const assignedVideos: AssignedVideo[] = [
  {
    id: 'av-1',
    title: 'Rhythmic Auditory Stimulation (RAS) Technique',
    description: 'Practice video for gait training using rhythmic cues. Follow along with the demonstrated exercises.',
    videoUrl: 'https://example.com/video/ras-technique',
    thumbnailUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800',
    duration: '12:30',
    assignedBy: 'Dr. Sarah Johnson',
    assignedDate: '2025-10-05',
    notes: 'Practice this technique 3 times per week. Focus on maintaining consistent rhythm with your steps.',
    completed: false,
  },
  {
    id: 'av-2',
    title: 'Speech Exercises with Melodic Intonation',
    description: 'Melodic intonation therapy exercises to support speech production and articulation.',
    videoUrl: 'https://example.com/video/speech-exercises',
    thumbnailUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=800',
    duration: '15:45',
    assignedBy: 'Dr. Sarah Johnson',
    assignedDate: '2025-10-08',
    notes: 'Complete daily. Pay attention to the pitch variations and try to match them as closely as possible.',
    completed: true,
  },
  {
    id: 'av-3',
    title: 'Therapeutic Singing for Breath Control',
    description: 'Guided singing exercises designed to improve respiratory function and breath support.',
    videoUrl: 'https://example.com/video/breath-control',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800',
    duration: '10:20',
    assignedBy: 'NMTSA Therapist Team',
    assignedDate: '2025-10-10',
    notes: 'Start with 5 minutes and gradually increase duration as comfort allows.',
    completed: false,
  },
  {
    id: 'av-4',
    title: 'Motor Coordination Exercises',
    description: 'Bilateral coordination activities using musical instruments and rhythmic patterns.',
    videoUrl: 'https://example.com/video/motor-coordination',
    thumbnailUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800',
    duration: '18:15',
    assignedBy: 'Dr. Sarah Johnson',
    assignedDate: '2025-10-11',
    notes: 'Focus on smooth, controlled movements. Don\'t rush - accuracy is more important than speed.',
    completed: false,
  },
];
