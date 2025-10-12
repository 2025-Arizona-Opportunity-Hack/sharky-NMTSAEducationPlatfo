// NMTSA Learning Management System - Hard-coded Content Data
// This file contains all educational content, courses, and collections for the platform

// ============================================================================
// CATEGORIES - Main content organization
// ============================================================================
export const CATEGORIES = {
  NMT_FUNDAMENTALS: {
    id: 'nmt-fundamentals',
    name: 'NMT Fundamentals',
    description: 'Core principles and foundational knowledge of Neuromuscular Therapy',
    icon: 'BookOpen',
    color: '#3B82F6'
  },
  CONTINUING_EDUCATION: {
    id: 'continuing-education',
    name: 'Continuing Education',
    description: 'Professional development and CE credits for healthcare practitioners',
    icon: 'GraduationCap',
    color: '#10B981'
  },
  CLIENT_EDUCATION: {
    id: 'client-education',
    name: 'Client & Family Education',
    description: 'Educational resources for clients and families supporting therapy',
    icon: 'Users',
    color: '#F59E0B'
  },
  CERTIFICATION: {
    id: 'certification',
    name: 'NMT Certification',
    description: 'Professional certification pathways and requirements',
    icon: 'Award',
    color: '#8B5CF6'
  },
  CLINICAL_TECHNIQUES: {
    id: 'clinical-techniques',
    name: 'Clinical Techniques',
    description: 'Advanced techniques and clinical applications',
    icon: 'Activity',
    color: '#EF4444'
  },
  ANATOMY_PHYSIOLOGY: {
    id: 'anatomy-physiology',
    name: 'Anatomy & Physiology',
    description: 'Detailed anatomical and physiological foundations',
    icon: 'Brain',
    color: '#06B6D4'
  }
};

// ============================================================================
// USER GROUPS - Define access levels and permissions
// ============================================================================
export const USER_GROUPS = {
  HEALTHCARE_PROFESSIONAL: {
    id: 'healthcare-professional',
    name: 'Healthcare Professional',
    description: 'Licensed practitioners seeking CE credits and NMT certification',
    permissions: {
      accessPaidContent: true,
      earnCECredits: true,
      certificationEligible: true,
      accessClientContent: true,
      accessProfessionalContent: true
    },
    features: [
      'Earn continuing education credits',
      'Access NMT certification programs',
      'Advanced clinical technique training',
      'Professional development resources',
      'Client education materials to share'
    ]
  },
  CLIENT_FAMILY: {
    id: 'client-family',
    name: 'Client / Family Member',
    description: 'Individuals receiving NMT or supporting someone in therapy',
    permissions: {
      accessPaidContent: false,
      earnCECredits: false,
      certificationEligible: false,
      accessClientContent: true,
      accessProfessionalContent: false
    },
    features: [
      'Access free educational materials',
      'Purchase premium course content',
      'Learn about NMT therapy benefits',
      'Support therapy journey at home',
      'Understand treatment processes'
    ]
  },
  ADMIN: {
    id: 'admin',
    name: 'Administrator',
    description: 'Platform administrators with full access',
    permissions: {
      accessPaidContent: true,
      earnCECredits: true,
      certificationEligible: true,
      accessClientContent: true,
      accessProfessionalContent: true,
      manageContent: true,
      manageUsers: true,
      viewAnalytics: true
    },
    features: [
      'Full platform access',
      'Content management',
      'User management',
      'Analytics and reporting',
      'System configuration'
    ]
  }
};

// ============================================================================
// CONTENT TYPES
// ============================================================================
export const CONTENT_TYPES = {
  VIDEO: 'video',
  ARTICLE: 'article',
  PDF: 'pdf',
  INTERACTIVE: 'interactive',
  QUIZ: 'quiz',
  WEBINAR: 'webinar'
};

// ============================================================================
// EDUCATIONAL CONTENT - Videos, Articles, and Materials
// ============================================================================
export const EDUCATIONAL_CONTENT = [
  // ========== NMT FUNDAMENTALS ==========
  {
    id: 'nmt-intro-001',
    title: 'Introduction to Neuromuscular Therapy',
    description: 'Comprehensive overview of NMT principles, history, and applications in modern healthcare.',
    type: CONTENT_TYPES.VIDEO,
    category: CATEGORIES.NMT_FUNDAMENTALS.id,
    duration: '45 minutes',
    level: 'Beginner',
    isPublic: true,
    isPaid: false,
    targetAudience: ['healthcare-professional', 'client-family'],
    tags: ['fundamentals', 'introduction', 'overview', 'NMT basics'],
    thumbnail: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800',
    videoUrl: 'https://example.com/videos/nmt-intro-001.mp4',
    ceCredits: null,
    author: {
      name: 'Dr. Sarah Mitchell',
      credentials: 'PhD, LMT, NMT-C',
      bio: 'Leading expert in Neuromuscular Therapy with 20+ years experience'
    },
    publishedDate: '2024-01-15',
    lastUpdated: '2024-10-01',
    viewCount: 3524,
    rating: 4.8
  },
  {
    id: 'nmt-fundamentals-002',
    title: 'Understanding Myofascial Pain Patterns',
    description: 'Deep dive into identifying and treating common myofascial pain patterns using NMT techniques.',
    type: CONTENT_TYPES.VIDEO,
    category: CATEGORIES.NMT_FUNDAMENTALS.id,
    duration: '60 minutes',
    level: 'Intermediate',
    isPublic: false,
    isPaid: true,
    price: 49.99,
    targetAudience: ['healthcare-professional'],
    tags: ['myofascial', 'pain patterns', 'trigger points', 'assessment'],
    thumbnail: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800',
    videoUrl: 'https://example.com/videos/nmt-fundamentals-002.mp4',
    ceCredits: 1.0,
    author: {
      name: 'James Richardson',
      credentials: 'MS, LMT, NMT-C',
      bio: 'Clinical director specializing in chronic pain management'
    },
    publishedDate: '2024-02-20',
    lastUpdated: '2024-09-15',
    viewCount: 1842,
    rating: 4.9
  },
  {
    id: 'nmt-article-001',
    title: 'The Science Behind Neuromuscular Therapy',
    description: 'Evidence-based research article exploring the neurological and muscular mechanisms that make NMT effective.',
    type: CONTENT_TYPES.ARTICLE,
    category: CATEGORIES.NMT_FUNDAMENTALS.id,
    duration: '15 minutes read',
    level: 'Intermediate',
    isPublic: true,
    isPaid: false,
    targetAudience: ['healthcare-professional', 'client-family'],
    tags: ['science', 'research', 'evidence-based', 'neuroscience'],
    thumbnail: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800',
    articleUrl: '/articles/nmt-science-001.html',
    ceCredits: null,
    author: {
      name: 'Dr. Emily Chen',
      credentials: 'PhD, Neuroscience',
      bio: 'Research scientist studying pain mechanisms and manual therapy'
    },
    publishedDate: '2024-03-10',
    lastUpdated: '2024-08-20',
    viewCount: 5632,
    rating: 4.7
  },

  // ========== CONTINUING EDUCATION ==========
  {
    id: 'ce-advanced-001',
    title: 'Advanced NMT for Lower Back Pain',
    description: 'Comprehensive CE course covering assessment and treatment protocols for chronic lower back pain using NMT.',
    type: CONTENT_TYPES.VIDEO,
    category: CATEGORIES.CONTINUING_EDUCATION.id,
    duration: '4 hours',
    level: 'Advanced',
    isPublic: false,
    isPaid: true,
    price: 199.99,
    targetAudience: ['healthcare-professional'],
    tags: ['CE credits', 'lower back pain', 'advanced techniques', 'clinical protocols'],
    thumbnail: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800',
    videoUrl: 'https://example.com/videos/ce-advanced-001.mp4',
    ceCredits: 4.0,
    author: {
      name: 'Dr. Michael Torres',
      credentials: 'DC, NMT-C, CMTPT',
      bio: 'Internationally recognized expert in spinal dysfunction and NMT'
    },
    publishedDate: '2024-01-05',
    lastUpdated: '2024-10-05',
    viewCount: 892,
    rating: 4.9,
    requirements: 'Basic NMT certification required'
  },
  {
    id: 'ce-webinar-001',
    title: 'Current Trends in Manual Therapy Research',
    description: 'Live webinar discussing the latest research findings in manual therapy and their clinical applications.',
    type: CONTENT_TYPES.WEBINAR,
    category: CATEGORIES.CONTINUING_EDUCATION.id,
    duration: '90 minutes',
    level: 'All Levels',
    isPublic: false,
    isPaid: true,
    price: 75.00,
    targetAudience: ['healthcare-professional'],
    tags: ['webinar', 'research', 'evidence-based', 'current trends'],
    thumbnail: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800',
    webinarUrl: 'https://zoom.us/webinar/example-001',
    ceCredits: 1.5,
    author: {
      name: 'Dr. Rachel Goldman',
      credentials: 'PhD, PT, OCS',
      bio: 'Physical therapist and researcher in manual therapy outcomes'
    },
    publishedDate: '2024-09-01',
    scheduledDate: '2024-11-15',
    viewCount: 245,
    rating: 4.8
  },
  {
    id: 'ce-quiz-001',
    title: 'NMT Principles Assessment',
    description: 'Comprehensive quiz to test your knowledge of core NMT principles and techniques.',
    type: CONTENT_TYPES.QUIZ,
    category: CATEGORIES.CONTINUING_EDUCATION.id,
    duration: '30 minutes',
    level: 'Intermediate',
    isPublic: false,
    isPaid: true,
    price: 25.00,
    targetAudience: ['healthcare-professional'],
    tags: ['assessment', 'quiz', 'knowledge check', 'certification prep'],
    thumbnail: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=800',
    quizUrl: '/quizzes/ce-quiz-001',
    ceCredits: 0.5,
    passingScore: 80,
    questionCount: 50,
    publishedDate: '2024-04-12',
    viewCount: 1523,
    rating: 4.6
  },

  // ========== CLIENT & FAMILY EDUCATION ==========
  {
    id: 'client-basics-001',
    title: 'What to Expect from Your First NMT Session',
    description: 'A friendly guide for clients new to Neuromuscular Therapy, covering what happens during a session.',
    type: CONTENT_TYPES.VIDEO,
    category: CATEGORIES.CLIENT_EDUCATION.id,
    duration: '12 minutes',
    level: 'Beginner',
    isPublic: true,
    isPaid: false,
    targetAudience: ['client-family'],
    tags: ['client education', 'first session', 'what to expect', 'NMT basics'],
    thumbnail: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800',
    videoUrl: 'https://example.com/videos/client-basics-001.mp4',
    ceCredits: null,
    author: {
      name: 'Lisa Anderson',
      credentials: 'LMT, NMT-C',
      bio: 'Patient educator specializing in therapeutic communication'
    },
    publishedDate: '2024-02-01',
    lastUpdated: '2024-09-10',
    viewCount: 8234,
    rating: 4.9
  },
  {
    id: 'client-home-care-001',
    title: 'Self-Care Techniques Between Sessions',
    description: 'Simple stretches and self-massage techniques clients can use at home to support their therapy.',
    type: CONTENT_TYPES.VIDEO,
    category: CATEGORIES.CLIENT_EDUCATION.id,
    duration: '25 minutes',
    level: 'Beginner',
    isPublic: true,
    isPaid: false,
    targetAudience: ['client-family'],
    tags: ['self-care', 'home exercises', 'stretching', 'maintenance'],
    thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800',
    videoUrl: 'https://example.com/videos/client-home-care-001.mp4',
    ceCredits: null,
    author: {
      name: 'David Lee',
      credentials: 'LMT, CPT',
      bio: 'Massage therapist and personal trainer focused on client empowerment'
    },
    publishedDate: '2024-03-15',
    lastUpdated: '2024-08-25',
    viewCount: 12456,
    rating: 4.8
  },
  {
    id: 'client-article-001',
    title: 'Understanding Chronic Pain: A Guide for Patients',
    description: 'Comprehensive article explaining chronic pain mechanisms in accessible language for patients and families.',
    type: CONTENT_TYPES.ARTICLE,
    category: CATEGORIES.CLIENT_EDUCATION.id,
    duration: '10 minutes read',
    level: 'Beginner',
    isPublic: true,
    isPaid: false,
    targetAudience: ['client-family'],
    tags: ['chronic pain', 'patient education', 'pain science', 'understanding'],
    thumbnail: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
    articleUrl: '/articles/client-chronic-pain-001.html',
    ceCredits: null,
    author: {
      name: 'Dr. Jennifer Walsh',
      credentials: 'MD, Pain Management',
      bio: 'Physician specializing in integrative pain management'
    },
    publishedDate: '2024-04-22',
    lastUpdated: '2024-09-30',
    viewCount: 9845,
    rating: 4.7
  },
  {
    id: 'client-premium-001',
    title: 'Complete Guide to Supporting Your Therapy Journey',
    description: 'Premium course for clients covering nutrition, exercise, stress management, and lifestyle factors.',
    type: CONTENT_TYPES.VIDEO,
    category: CATEGORIES.CLIENT_EDUCATION.id,
    duration: '2 hours',
    level: 'All Levels',
    isPublic: false,
    isPaid: true,
    price: 79.99,
    targetAudience: ['client-family'],
    tags: ['lifestyle', 'holistic health', 'wellness', 'comprehensive guide'],
    thumbnail: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800',
    videoUrl: 'https://example.com/videos/client-premium-001.mp4',
    ceCredits: null,
    author: {
      name: 'Maria Santos',
      credentials: 'RD, LMT, Health Coach',
      bio: 'Integrative health practitioner and wellness educator'
    },
    publishedDate: '2024-05-10',
    lastUpdated: '2024-10-01',
    viewCount: 3421,
    rating: 4.9
  },

  // ========== CERTIFICATION ==========
  {
    id: 'cert-pathway-001',
    title: 'NMT Certification Pathway Overview',
    description: 'Complete guide to becoming a certified Neuromuscular Therapist including requirements and timeline.',
    type: CONTENT_TYPES.VIDEO,
    category: CATEGORIES.CERTIFICATION.id,
    duration: '35 minutes',
    level: 'Beginner',
    isPublic: true,
    isPaid: false,
    targetAudience: ['healthcare-professional'],
    tags: ['certification', 'requirements', 'pathway', 'professional development'],
    thumbnail: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800',
    videoUrl: 'https://example.com/videos/cert-pathway-001.mp4',
    ceCredits: null,
    author: {
      name: 'Robert Martinez',
      credentials: 'LMT, NMT-C, Education Director',
      bio: 'NMTSA Education Director overseeing certification programs'
    },
    publishedDate: '2024-01-20',
    lastUpdated: '2024-09-05',
    viewCount: 6234,
    rating: 4.8
  },
  {
    id: 'cert-module-001',
    title: 'NMT Certification Module 1: Assessment Fundamentals',
    description: 'First module in the NMT certification series covering comprehensive patient assessment techniques.',
    type: CONTENT_TYPES.VIDEO,
    category: CATEGORIES.CERTIFICATION.id,
    duration: '6 hours',
    level: 'Advanced',
    isPublic: false,
    isPaid: true,
    price: 499.99,
    targetAudience: ['healthcare-professional'],
    tags: ['certification', 'assessment', 'module 1', 'clinical skills'],
    thumbnail: 'https://images.unsplash.com/photo-1582560469781-1965b9af903d?w=800',
    videoUrl: 'https://example.com/videos/cert-module-001.mp4',
    ceCredits: 6.0,
    author: {
      name: 'Dr. Patricia Wong',
      credentials: 'DC, NMT-C, DACBSP',
      bio: 'Sports medicine specialist and NMT certification instructor'
    },
    publishedDate: '2024-02-15',
    lastUpdated: '2024-10-08',
    viewCount: 1245,
    rating: 4.9,
    requirements: 'Valid massage therapy or manual therapy license required'
  },
  {
    id: 'cert-exam-prep-001',
    title: 'NMT Certification Exam Preparation',
    description: 'Comprehensive exam prep course with practice questions and review of all certification material.',
    type: CONTENT_TYPES.INTERACTIVE,
    category: CATEGORIES.CERTIFICATION.id,
    duration: '8 hours',
    level: 'Advanced',
    isPublic: false,
    isPaid: true,
    price: 299.99,
    targetAudience: ['healthcare-professional'],
    tags: ['exam prep', 'certification', 'practice questions', 'review'],
    thumbnail: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=800',
    courseUrl: '/courses/cert-exam-prep-001',
    ceCredits: null,
    author: {
      name: 'Thomas Bradley',
      credentials: 'LMT, NMT-C, Exam Coordinator',
      bio: 'Certification exam developer with 15+ years experience'
    },
    publishedDate: '2024-03-01',
    viewCount: 2134,
    rating: 4.8
  },

  // ========== CLINICAL TECHNIQUES ==========
  {
    id: 'clinical-trigger-001',
    title: 'Advanced Trigger Point Therapy Techniques',
    description: 'Master-level instruction in precision trigger point location and treatment protocols.',
    type: CONTENT_TYPES.VIDEO,
    category: CATEGORIES.CLINICAL_TECHNIQUES.id,
    duration: '3 hours',
    level: 'Advanced',
    isPublic: false,
    isPaid: true,
    price: 179.99,
    targetAudience: ['healthcare-professional'],
    tags: ['trigger points', 'advanced techniques', 'clinical skills', 'treatment protocols'],
    thumbnail: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800',
    videoUrl: 'https://example.com/videos/clinical-trigger-001.mp4',
    ceCredits: 3.0,
    author: {
      name: 'Dr. Amanda Foster',
      credentials: 'DO, NMT-C, FAAPM',
      bio: 'Osteopathic physician specializing in myofascial pain'
    },
    publishedDate: '2024-04-05',
    lastUpdated: '2024-09-20',
    viewCount: 1567,
    rating: 4.9
  },
  {
    id: 'clinical-sports-001',
    title: 'NMT for Sports Injuries',
    description: 'Specialized techniques for treating common sports injuries using neuromuscular therapy.',
    type: CONTENT_TYPES.VIDEO,
    category: CATEGORIES.CLINICAL_TECHNIQUES.id,
    duration: '2.5 hours',
    level: 'Intermediate',
    isPublic: false,
    isPaid: true,
    price: 149.99,
    targetAudience: ['healthcare-professional'],
    tags: ['sports medicine', 'injuries', 'athletic performance', 'rehabilitation'],
    thumbnail: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800',
    videoUrl: 'https://example.com/videos/clinical-sports-001.mp4',
    ceCredits: 2.5,
    author: {
      name: 'Kevin Thompson',
      credentials: 'PT, DPT, NMT-C, SCS',
      bio: 'Sports physical therapist for professional athletes'
    },
    publishedDate: '2024-05-20',
    lastUpdated: '2024-10-02',
    viewCount: 2341,
    rating: 4.8
  },
  {
    id: 'clinical-pdf-001',
    title: 'NMT Treatment Protocol Reference Guide',
    description: 'Downloadable PDF with detailed treatment protocols for 50+ common conditions.',
    type: CONTENT_TYPES.PDF,
    category: CATEGORIES.CLINICAL_TECHNIQUES.id,
    duration: 'Reference material',
    level: 'All Levels',
    isPublic: false,
    isPaid: true,
    price: 59.99,
    targetAudience: ['healthcare-professional'],
    tags: ['reference guide', 'protocols', 'clinical resource', 'PDF'],
    thumbnail: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=800',
    pdfUrl: '/downloads/clinical-protocols-guide.pdf',
    ceCredits: null,
    author: {
      name: 'NMTSA Clinical Team',
      credentials: 'Collective authorship',
      bio: 'Team of certified NMT specialists and educators'
    },
    publishedDate: '2024-06-01',
    downloadCount: 3456,
    rating: 4.7
  },

  // ========== ANATOMY & PHYSIOLOGY ==========
  {
    id: 'anatomy-muscles-001',
    title: 'Muscular System Deep Dive for NMT',
    description: 'Comprehensive study of muscular anatomy with focus on palpation and treatment implications.',
    type: CONTENT_TYPES.VIDEO,
    category: CATEGORIES.ANATOMY_PHYSIOLOGY.id,
    duration: '4 hours',
    level: 'Intermediate',
    isPublic: false,
    isPaid: true,
    price: 189.99,
    targetAudience: ['healthcare-professional'],
    tags: ['anatomy', 'muscular system', 'palpation', 'education'],
    thumbnail: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=800',
    videoUrl: 'https://example.com/videos/anatomy-muscles-001.mp4',
    ceCredits: 4.0,
    author: {
      name: 'Dr. Susan Harper',
      credentials: 'PhD, Anatomy, NMT-C',
      bio: 'Anatomy professor specializing in clinical applications'
    },
    publishedDate: '2024-03-25',
    lastUpdated: '2024-09-12',
    viewCount: 2876,
    rating: 4.9
  },
  {
    id: 'anatomy-nervous-001',
    title: 'Neuroanatomy for Manual Therapists',
    description: 'Essential neuroanatomy knowledge for understanding pain pathways and nerve-related conditions.',
    type: CONTENT_TYPES.VIDEO,
    category: CATEGORIES.ANATOMY_PHYSIOLOGY.id,
    duration: '3 hours',
    level: 'Advanced',
    isPublic: false,
    isPaid: true,
    price: 169.99,
    targetAudience: ['healthcare-professional'],
    tags: ['neuroanatomy', 'nervous system', 'pain pathways', 'advanced'],
    thumbnail: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800',
    videoUrl: 'https://example.com/videos/anatomy-nervous-001.mp4',
    ceCredits: 3.0,
    author: {
      name: 'Dr. Richard Kumar',
      credentials: 'MD, Neurology',
      bio: 'Neurologist with expertise in pain science education'
    },
    publishedDate: '2024-07-10',
    viewCount: 1432,
    rating: 4.8
  },
  {
    id: 'anatomy-interactive-001',
    title: '3D Interactive Anatomy Explorer',
    description: 'Interactive 3D models of muscles, nerves, and fascia with treatment point overlays.',
    type: CONTENT_TYPES.INTERACTIVE,
    category: CATEGORIES.ANATOMY_PHYSIOLOGY.id,
    duration: 'Self-paced',
    level: 'All Levels',
    isPublic: false,
    isPaid: true,
    price: 129.99,
    targetAudience: ['healthcare-professional'],
    tags: ['3D anatomy', 'interactive', 'visual learning', 'technology'],
    thumbnail: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=800',
    appUrl: '/interactive/3d-anatomy',
    ceCredits: null,
    author: {
      name: 'NMTSA Tech Team',
      credentials: 'Educational Technology',
      bio: 'Development team creating innovative learning tools'
    },
    publishedDate: '2024-08-15',
    viewCount: 4567,
    rating: 4.9
  }
];

// ============================================================================
// COLLECTIONS - Organized groups of content
// ============================================================================
export const COLLECTIONS = [
  {
    id: 'collection-001',
    title: 'NMT Beginner Bundle',
    description: 'Complete starter package for those new to Neuromuscular Therapy',
    thumbnail: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800',
    type: 'bundle',
    category: CATEGORIES.NMT_FUNDAMENTALS.id,
    isPublic: true,
    isPaid: false,
    targetAudience: ['healthcare-professional', 'client-family'],
    contentIds: ['nmt-intro-001', 'nmt-article-001', 'client-basics-001'],
    totalDuration: '72 minutes',
    itemCount: 3,
    tags: ['beginner', 'fundamentals', 'introduction'],
    createdDate: '2024-01-01',
    featured: true
  },
  {
    id: 'collection-002',
    title: 'Professional Certification Track',
    description: 'Complete pathway to NMT certification with all required modules',
    thumbnail: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800',
    type: 'certification-pathway',
    category: CATEGORIES.CERTIFICATION.id,
    isPublic: false,
    isPaid: true,
    price: 1999.99,
    savingsAmount: 500.00,
    targetAudience: ['healthcare-professional'],
    contentIds: ['cert-pathway-001', 'cert-module-001', 'cert-exam-prep-001'],
    totalDuration: '50+ hours',
    itemCount: 12,
    ceCredits: 30.0,
    tags: ['certification', 'professional', 'comprehensive'],
    requirements: 'Valid healthcare license required',
    createdDate: '2024-02-01',
    featured: true
  },
  {
    id: 'collection-003',
    title: 'Client Wellness Series',
    description: 'Everything clients need to support their therapy and recovery',
    thumbnail: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800',
    type: 'series',
    category: CATEGORIES.CLIENT_EDUCATION.id,
    isPublic: true,
    isPaid: true,
    price: 99.99,
    savingsAmount: 39.99,
    targetAudience: ['client-family'],
    contentIds: ['client-basics-001', 'client-home-care-001', 'client-article-001', 'client-premium-001'],
    totalDuration: '3+ hours',
    itemCount: 4,
    tags: ['wellness', 'client education', 'self-care'],
    createdDate: '2024-03-01',
    featured: false
  },
  {
    id: 'collection-004',
    title: 'Advanced Clinical Techniques Masterclass',
    description: 'Master-level training in advanced NMT techniques for experienced practitioners',
    thumbnail: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800',
    type: 'masterclass',
    category: CATEGORIES.CLINICAL_TECHNIQUES.id,
    isPublic: false,
    isPaid: true,
    price: 599.99,
    savingsAmount: 129.97,
    targetAudience: ['healthcare-professional'],
    contentIds: ['clinical-trigger-001', 'clinical-sports-001', 'clinical-pdf-001', 'nmt-fundamentals-002'],
    totalDuration: '12+ hours',
    itemCount: 6,
    ceCredits: 8.5,
    tags: ['advanced', 'clinical', 'masterclass'],
    requirements: 'NMT-C or equivalent certification',
    createdDate: '2024-04-01',
    featured: true
  },
  {
    id: 'collection-005',
    title: 'Continuing Education Bundle - 2024',
    description: 'Full year of CE credits with diverse topics in manual therapy',
    thumbnail: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800',
    type: 'bundle',
    category: CATEGORIES.CONTINUING_EDUCATION.id,
    isPublic: false,
    isPaid: true,
    price: 899.99,
    savingsAmount: 350.00,
    targetAudience: ['healthcare-professional'],
    contentIds: ['ce-advanced-001', 'ce-webinar-001', 'ce-quiz-001'],
    totalDuration: '20+ hours',
    itemCount: 8,
    ceCredits: 20.0,
    tags: ['CE credits', 'continuing education', 'professional development'],
    createdDate: '2024-01-15',
    featured: true
  },
  {
    id: 'collection-006',
    title: 'Anatomy & Physiology Complete',
    description: 'Comprehensive anatomical education for NMT practitioners',
    thumbnail: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800',
    type: 'series',
    category: CATEGORIES.ANATOMY_PHYSIOLOGY.id,
    isPublic: false,
    isPaid: true,
    price: 449.99,
    savingsAmount: 99.98,
    targetAudience: ['healthcare-professional'],
    contentIds: ['anatomy-muscles-001', 'anatomy-nervous-001', 'anatomy-interactive-001'],
    totalDuration: '15+ hours',
    itemCount: 5,
    ceCredits: 10.0,
    tags: ['anatomy', 'physiology', 'education'],
    createdDate: '2024-05-01',
    featured: false
  },
  {
    id: 'collection-007',
    title: 'Free Resources Library',
    description: 'Curated collection of free educational materials for everyone',
    thumbnail: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800',
    type: 'library',
    category: CATEGORIES.CLIENT_EDUCATION.id,
    isPublic: true,
    isPaid: false,
    targetAudience: ['healthcare-professional', 'client-family'],
    contentIds: ['nmt-intro-001', 'nmt-article-001', 'client-basics-001', 'client-home-care-001', 'client-article-001', 'cert-pathway-001'],
    totalDuration: 'Varies',
    itemCount: 6,
    tags: ['free', 'resources', 'education'],
    createdDate: '2024-01-01',
    featured: true
  }
];

// ============================================================================
// TAGS - For filtering and organization
// ============================================================================
export const CONTENT_TAGS = [
  // General
  'fundamentals', 'introduction', 'overview', 'beginner', 'intermediate', 'advanced',
  // Clinical
  'assessment', 'treatment', 'protocols', 'clinical skills', 'techniques',
  // Specific Topics
  'trigger points', 'myofascial', 'pain patterns', 'chronic pain', 'sports medicine',
  'lower back pain', 'anatomy', 'physiology', 'neuroanatomy',
  // Education Type
  'CE credits', 'certification', 'professional development', 'client education',
  'self-care', 'home exercises', 'wellness',
  // Format
  'video', 'article', 'PDF', 'interactive', 'quiz', 'webinar',
  // Audience
  'healthcare professional', 'client', 'family', 'all levels'
];

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Get content by category
 */
export const getContentByCategory = (categoryId) => {
  return EDUCATIONAL_CONTENT.filter(content => content.category === categoryId);
};

/**
 * Get content by user group permissions
 */
export const getContentForUserGroup = (userGroupId) => {
  return EDUCATIONAL_CONTENT.filter(content =>
    content.targetAudience.includes(userGroupId)
  );
};

/**
 * Get public (free) content
 */
export const getPublicContent = () => {
  return EDUCATIONAL_CONTENT.filter(content => content.isPublic && !content.isPaid);
};

/**
 * Get paid content
 */
export const getPaidContent = () => {
  return EDUCATIONAL_CONTENT.filter(content => content.isPaid);
};

/**
 * Get content with CE credits
 */
export const getCEContent = () => {
  return EDUCATIONAL_CONTENT.filter(content => content.ceCredits && content.ceCredits > 0);
};

/**
 * Get featured collections
 */
export const getFeaturedCollections = () => {
  return COLLECTIONS.filter(collection => collection.featured);
};

/**
 * Get content by IDs (for collections)
 */
export const getContentByIds = (contentIds) => {
  return EDUCATIONAL_CONTENT.filter(content => contentIds.includes(content.id));
};

/**
 * Search content by query
 */
export const searchContent = (query) => {
  const lowerQuery = query.toLowerCase();
  return EDUCATIONAL_CONTENT.filter(content =>
    content.title.toLowerCase().includes(lowerQuery) ||
    content.description.toLowerCase().includes(lowerQuery) ||
    content.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
};

/**
 * Get content statistics
 */
export const getContentStats = () => {
  return {
    totalContent: EDUCATIONAL_CONTENT.length,
    publicContent: getPublicContent().length,
    paidContent: getPaidContent().length,
    ceContent: getCEContent().length,
    totalCollections: COLLECTIONS.length,
    totalCategories: Object.keys(CATEGORIES).length,
    totalCECredits: getCEContent().reduce((sum, content) => sum + (content.ceCredits || 0), 0)
  };
};
