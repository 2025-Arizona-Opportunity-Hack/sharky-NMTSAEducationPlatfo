export interface Course {
  id: string;
  title: string;
  description: string;
  color: string;
  progress: number;
  instructor: string;
  image?: string;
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
    id: 'nmt-intro-001',
    title: 'Introduction to Neuromuscular Therapy',
    description: 'Comprehensive overview of NMT principles, history, and applications in modern healthcare',
    color: 'bg-blue-500',
    progress: 0,
    instructor: 'Dr. Sarah Mitchell, PhD, LMT, NMT-C',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&auto=format&fit=crop&ar=4:3',
  },
  {
    id: 'nmt-fundamentals-002',
    title: 'Understanding Myofascial Pain Patterns',
    description: 'Deep dive into identifying and treating common myofascial pain patterns using NMT techniques',
    color: 'bg-purple-500',
    progress: 0,
    instructor: 'James Richardson, MS, LMT, NMT-C',
    image: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&h=600&auto=format&fit=crop&ar=4:3',
  },
  {
    id: 'ce-advanced-001',
    title: 'Advanced NMT for Lower Back Pain',
    description: 'Comprehensive CE course covering assessment and treatment protocols for chronic lower back pain',
    color: 'bg-green-500',
    progress: 0,
    instructor: 'Dr. Michael Torres, DC, NMT-C, CMTPT',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&h=600&auto=format&fit=crop&ar=4:3',
  },
  {
    id: 'client-basics-001',
    title: 'What to Expect from Your First NMT Session',
    description: 'A friendly guide for clients new to Neuromuscular Therapy, covering what happens during a session',
    color: 'bg-orange-500',
    progress: 0,
    instructor: 'Lisa Anderson, LMT, NMT-C',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&h=600&auto=format&fit=crop&ar=4:3',
  },
  {
    id: 'clinical-trigger-001',
    title: 'Advanced Trigger Point Therapy Techniques',
    description: 'Master-level instruction in precision trigger point location and treatment protocols',
    color: 'bg-pink-500',
    progress: 0,
    instructor: 'Dr. Amanda Foster, DO, NMT-C, FAAPM',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&auto=format&fit=crop&ar=4:3',
  },
  {
    id: 'anatomy-muscles-001',
    title: 'Muscular System Deep Dive for NMT',
    description: 'Comprehensive study of muscular anatomy with focus on palpation and treatment implications',
    color: 'bg-indigo-500',
    progress: 0,
    instructor: 'Dr. Susan Harper, PhD, Anatomy, NMT-C',
    image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=800&h=600&auto=format&fit=crop&ar=4:3',
  },
];

export const courseMaterials: Record<string, Material[]> = {
  'nmt-intro-001': [
    {
      id: 'nmt-intro-001-1',
      title: 'Welcome to Neuromuscular Therapy',
      type: 'video',
      url: 'https://example.com/nmt-intro-welcome',
      duration: '10:30',
      order: 1,
    },
    {
      id: 'nmt-intro-001-2',
      title: 'Course Overview and Learning Objectives',
      type: 'pdf',
      url: 'https://example.com/nmt-intro-syllabus.pdf',
      order: 2,
    },
    {
      id: 'nmt-intro-001-3',
      title: 'What is Neuromuscular Therapy?',
      type: 'text',
      content: `# What is Neuromuscular Therapy?

Neuromuscular Therapy (NMT) is a specialized form of manual therapy that addresses pain and dysfunction in the soft tissues of the body.

## Core Principles:
- Identification and treatment of trigger points
- Assessment of postural and biomechanical dysfunction
- Understanding pain referral patterns
- Integration of multiple body systems

## Applications:
- Chronic pain management
- Sports injury rehabilitation
- Postural correction
- Preventive care

NMT combines evidence-based techniques with comprehensive assessment to provide effective, lasting relief.`,
      order: 3,
    },
    {
      id: 'nmt-intro-001-4',
      title: 'History and Development of NMT',
      type: 'video',
      url: 'https://example.com/nmt-history',
      duration: '15:45',
      order: 4,
    },
    {
      id: 'nmt-intro-001-5',
      title: 'NMT in Modern Healthcare',
      type: 'document',
      url: 'https://example.com/nmt-modern-healthcare.doc',
      order: 5,
    },
    {
      id: 'nmt-intro-001-6',
      title: 'Muscle Groups Reference Chart',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800',
      order: 6,
    },
  ],
  'nmt-fundamentals-002': [
    {
      id: 'nmt-fundamentals-002-1',
      title: 'Understanding Myofascial Pain',
      type: 'video',
      url: 'https://example.com/myofascial-pain-intro',
      duration: '18:25',
      order: 1,
    },
    {
      id: 'nmt-fundamentals-002-2',
      title: 'Trigger Point Theory and Science',
      type: 'text',
      content: `# Trigger Point Theory

Myofascial trigger points are hyperirritable spots in skeletal muscle that are associated with palpable nodules in taut bands.

## Characteristics:
- Local tenderness and referred pain
- Taut bands in affected muscle
- Jump sign on palpation
- Reproduction of patient's pain complaint

## Types of Trigger Points:
- Active: Causing current pain
- Latent: Not causing current pain but may restrict movement
- Satellite: Developed due to compensation
- Attachment: Located at muscle-tendon junction

## Treatment Approaches:
1. Direct pressure techniques
2. Stretch and release
3. Post-isometric relaxation
4. Neuromuscular re-education

Understanding trigger point mechanisms is essential for effective NMT practice.`,
      order: 2,
    },
    {
      id: 'nmt-fundamentals-002-3',
      title: 'Common Pain Referral Patterns',
      type: 'pdf',
      url: 'https://example.com/pain-referral-patterns.pdf',
      order: 3,
    },
    {
      id: 'nmt-fundamentals-002-4',
      title: 'Pain Referral Pattern Diagrams',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800',
      order: 4,
    },
  ],
  'ce-advanced-001': [
    {
      id: 'ce-advanced-001-1',
      title: 'Lower Back Pain Assessment Overview',
      type: 'video',
      url: 'https://example.com/lower-back-assessment',
      duration: '25:15',
      order: 1,
    },
    {
      id: 'ce-advanced-001-2',
      title: 'Comprehensive Assessment Protocol',
      type: 'document',
      url: 'https://example.com/assessment-protocol.doc',
      order: 2,
    },
    {
      id: 'ce-advanced-001-3',
      title: 'Treatment Techniques for Lower Back Pain',
      type: 'video',
      url: 'https://example.com/lower-back-treatment',
      duration: '35:40',
      order: 3,
    },
    {
      id: 'ce-advanced-001-4',
      title: 'Clinical Case Studies',
      type: 'pdf',
      url: 'https://example.com/lower-back-cases.pdf',
      order: 4,
    },
  ],
  'client-basics-001': [
    {
      id: 'client-basics-001-1',
      title: 'Welcome to Your NMT Journey',
      type: 'video',
      url: 'https://example.com/client-welcome',
      duration: '5:20',
      order: 1,
    },
    {
      id: 'client-basics-001-2',
      title: 'What Happens During Your First Session',
      type: 'text',
      content: `# Your First NMT Session: What to Expect

We understand that starting any new therapy can feel uncertain. Here's what you can expect during your first Neuromuscular Therapy session.

## Before Your Appointment:
- Wear comfortable, loose-fitting clothing
- Arrive 10 minutes early to complete intake forms
- Bring a list of current medications and health conditions
- Have specific goals or concerns in mind

## During the Session:
1. **Intake Interview (15-20 minutes)**
   - Discussion of your health history
   - Review of current pain or concerns
   - Goal setting for treatment

2. **Assessment (10-15 minutes)**
   - Postural analysis
   - Range of motion testing
   - Palpation of affected areas

3. **Treatment (30-45 minutes)**
   - Targeted manual therapy techniques
   - Trigger point therapy as needed
   - Client education throughout

4. **Home Care Instructions (5-10 minutes)**
   - Self-care techniques
   - Stretches or exercises
   - Follow-up recommendations

## After Your Session:
- Drink plenty of water
- Avoid strenuous activity for 24 hours
- Note any changes in symptoms
- Follow home care recommendations

Remember, healing is a journey, and we're here to support you every step of the way!`,
      order: 2,
    },
    {
      id: 'client-basics-001-3',
      title: 'Preparing for Your Session',
      type: 'pdf',
      url: 'https://example.com/session-prep.pdf',
      order: 3,
    },
    {
      id: 'client-basics-001-4',
      title: 'Common Questions About NMT',
      type: 'video',
      url: 'https://example.com/client-faq',
      duration: '8:15',
      order: 4,
    },
  ],
  'clinical-trigger-001': [
    {
      id: 'clinical-trigger-001-1',
      title: 'Advanced Trigger Point Identification',
      type: 'video',
      url: 'https://example.com/trigger-point-advanced',
      duration: '28:35',
      order: 1,
    },
    {
      id: 'clinical-trigger-001-2',
      title: 'Precision Palpation Techniques',
      type: 'video',
      url: 'https://example.com/precision-palpation',
      duration: '22:10',
      order: 2,
    },
    {
      id: 'clinical-trigger-001-3',
      title: 'Treatment Protocol Reference Guide',
      type: 'pdf',
      url: 'https://example.com/treatment-protocols.pdf',
      order: 3,
    },
    {
      id: 'clinical-trigger-001-4',
      title: 'Trigger Point Location Charts',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800',
      order: 4,
    },
  ],
  'anatomy-muscles-001': [
    {
      id: 'anatomy-muscles-001-1',
      title: 'Muscular System Overview',
      type: 'video',
      url: 'https://example.com/muscular-system-intro',
      duration: '22:45',
      order: 1,
    },
    {
      id: 'anatomy-muscles-001-2',
      title: 'Upper Body Musculature',
      type: 'text',
      content: `# Upper Body Musculature for NMT Practitioners

Understanding the detailed anatomy of upper body muscles is essential for effective Neuromuscular Therapy.

## Shoulder Girdle Complex:
- **Trapezius**: Upper, middle, and lower fibers with distinct functions
- **Levator Scapulae**: Common trigger point location
- **Rhomboids**: Major and minor, important for scapular stability
- **Serratus Anterior**: Scapular protraction and upward rotation

## Rotator Cuff:
- **Supraspinatus**: Abduction initiation
- **Infraspinatus**: External rotation
- **Teres Minor**: External rotation and adduction
- **Subscapularis**: Internal rotation

## Palpation Tips:
1. Always establish clear anatomical landmarks
2. Use appropriate pressure for each muscle layer
3. Communicate with client about sensation
4. Follow fiber direction during treatment

## Treatment Implications:
- Understand referral patterns for each muscle
- Consider muscle interactions and compensation patterns
- Assess both agonists and antagonists
- Integrate postural considerations

Mastery of muscular anatomy allows for precise, effective treatment and better clinical outcomes.`,
      order: 2,
    },
    {
      id: 'anatomy-muscles-001-3',
      title: 'Lower Body Musculature',
      type: 'video',
      url: 'https://example.com/lower-body-muscles',
      duration: '26:20',
      order: 3,
    },
    {
      id: 'anatomy-muscles-001-4',
      title: 'Muscle Attachment Sites Reference',
      type: 'pdf',
      url: 'https://example.com/muscle-attachments.pdf',
      order: 4,
    },
    {
      id: 'anatomy-muscles-001-5',
      title: 'Detailed Anatomy Illustrations',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=800',
      order: 5,
    },
  ],
};
