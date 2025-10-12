// NMTSA Learning Management System - User Roles & Permissions Configuration
// This file defines user roles, permissions, and access control for the platform

// ============================================================================
// USER ROLES
// ============================================================================
export const USER_ROLES = {
  ADMIN: 'admin',
  HEALTHCARE_PROFESSIONAL: 'healthcare-professional',
  CLIENT: 'client',
  GUEST: 'guest'
};

// ============================================================================
// ROLE CONFIGURATIONS
// ============================================================================
export const ROLE_CONFIG = {
  [USER_ROLES.ADMIN]: {
    id: USER_ROLES.ADMIN,
    name: 'Administrator',
    displayName: 'Admin',
    description: 'Full platform access with content and user management capabilities',
    level: 100,
    permissions: {
      // Content Access
      viewPublicContent: true,
      viewPaidContent: true,
      viewAllContent: true,
      accessClientContent: true,
      accessProfessionalContent: true,

      // Content Management
      createContent: true,
      editContent: true,
      deleteContent: true,
      publishContent: true,
      manageCollections: true,
      manageTags: true,
      uploadMedia: true,

      // User Management
      viewAllUsers: true,
      createUsers: true,
      editUsers: true,
      deleteUsers: true,
      assignRoles: true,
      managePermissions: true,

      // CE & Certification
      earnCECredits: true,
      issueCECredits: true,
      certificationEligible: true,
      manageCertifications: true,

      // Analytics & Reports
      viewAnalytics: true,
      viewReports: true,
      exportData: true,

      // System
      accessAdminPanel: true,
      modifySettings: true,
      viewLogs: true,
      manageIntegrations: true
    },
    features: [
      'Full platform access',
      'Content creation and management',
      'User administration',
      'Analytics and reporting',
      'System configuration',
      'Access all educational materials',
      'Issue CE credits and certifications'
    ],
    dashboardView: 'admin',
    landingPage: '/admin/dashboard'
  },

  [USER_ROLES.HEALTHCARE_PROFESSIONAL]: {
    id: USER_ROLES.HEALTHCARE_PROFESSIONAL,
    name: 'Healthcare Professional',
    displayName: 'Professional',
    description: 'Licensed healthcare practitioners seeking CE credits and NMT certification',
    level: 50,
    permissions: {
      // Content Access
      viewPublicContent: true,
      viewPaidContent: true, // After purchase
      viewAllContent: false,
      accessClientContent: true, // Can access to share with clients
      accessProfessionalContent: true,

      // Content Management
      createContent: false,
      editContent: false,
      deleteContent: false,
      publishContent: false,
      manageCollections: false,
      manageTags: false,
      uploadMedia: false,

      // User Management
      viewAllUsers: false,
      createUsers: false,
      editUsers: false,
      deleteUsers: false,
      assignRoles: false,
      managePermissions: false,

      // CE & Certification
      earnCECredits: true,
      issueCECredits: false,
      certificationEligible: true,
      manageCertifications: false,
      trackProgress: true,
      downloadCertificates: true,

      // Analytics & Reports
      viewAnalytics: false, // Own stats only
      viewReports: false,
      exportData: false,
      viewOwnProgress: true,

      // System
      accessAdminPanel: false,
      modifySettings: false,
      viewLogs: false,
      manageIntegrations: false,

      // Professional Features
      purchaseCourses: true,
      enrollInCourses: true,
      trackCECredits: true,
      accessCertificationPath: true,
      downloadResources: true,
      shareWithClients: true
    },
    features: [
      'Access professional training content',
      'Earn continuing education credits',
      'Pursue NMT certification',
      'Purchase and enroll in courses',
      'Track professional development',
      'Download educational resources',
      'Access client education materials to share'
    ],
    requirements: [
      'Valid healthcare license (LMT, PT, DC, MD, DO, etc.)',
      'Proof of professional credentials',
      'Professional liability insurance recommended'
    ],
    dashboardView: 'professional',
    landingPage: '/professional/dashboard'
  },

  [USER_ROLES.CLIENT]: {
    id: USER_ROLES.CLIENT,
    name: 'Client / Family Member',
    displayName: 'Client',
    description: 'Individuals receiving NMT or supporting someone in therapy',
    level: 10,
    permissions: {
      // Content Access
      viewPublicContent: true,
      viewPaidContent: true, // After purchase
      viewAllContent: false,
      accessClientContent: true,
      accessProfessionalContent: false,

      // Content Management
      createContent: false,
      editContent: false,
      deleteContent: false,
      publishContent: false,
      manageCollections: false,
      manageTags: false,
      uploadMedia: false,

      // User Management
      viewAllUsers: false,
      createUsers: false,
      editUsers: false,
      deleteUsers: false,
      assignRoles: false,
      managePermissions: false,

      // CE & Certification
      earnCECredits: false,
      issueCECredits: false,
      certificationEligible: false,
      manageCertifications: false,
      trackProgress: true,

      // Analytics & Reports
      viewAnalytics: false,
      viewReports: false,
      exportData: false,
      viewOwnProgress: true,

      // System
      accessAdminPanel: false,
      modifySettings: false,
      viewLogs: false,
      manageIntegrations: false,

      // Client Features
      purchaseCourses: true,
      enrollInCourses: true,
      accessWellnessContent: true,
      trackWellnessJourney: true,
      downloadClientResources: true
    },
    features: [
      'Access free educational materials',
      'Purchase premium wellness courses',
      'Learn about NMT therapy benefits',
      'Self-care and home exercise guidance',
      'Support your therapy journey',
      'Track progress and wellness goals'
    ],
    dashboardView: 'client',
    landingPage: '/client/dashboard'
  },

  [USER_ROLES.GUEST]: {
    id: USER_ROLES.GUEST,
    name: 'Guest',
    displayName: 'Guest',
    description: 'Visitors exploring the platform before registration',
    level: 0,
    permissions: {
      // Content Access
      viewPublicContent: true,
      viewPaidContent: false,
      viewAllContent: false,
      accessClientContent: false,
      accessProfessionalContent: false,

      // All other permissions false
      createContent: false,
      editContent: false,
      deleteContent: false,
      purchaseCourses: false,
      enrollInCourses: false
    },
    features: [
      'Browse public content',
      'View course catalog',
      'Learn about NMTSA',
      'Access free introductory materials'
    ],
    dashboardView: null,
    landingPage: '/explore'
  }
};

// ============================================================================
// CONTENT ACCESS RULES
// ============================================================================
export const CONTENT_ACCESS_RULES = {
  // Public content - anyone can view
  PUBLIC_FREE: {
    allowedRoles: [USER_ROLES.GUEST, USER_ROLES.CLIENT, USER_ROLES.HEALTHCARE_PROFESSIONAL, USER_ROLES.ADMIN],
    requiresPurchase: false,
    requiresEnrollment: false
  },

  // Paid content - must purchase first
  PAID_CLIENT: {
    allowedRoles: [USER_ROLES.CLIENT, USER_ROLES.HEALTHCARE_PROFESSIONAL, USER_ROLES.ADMIN],
    requiresPurchase: true,
    requiresEnrollment: true
  },

  // Professional only content
  PROFESSIONAL_ONLY: {
    allowedRoles: [USER_ROLES.HEALTHCARE_PROFESSIONAL, USER_ROLES.ADMIN],
    requiresPurchase: true,
    requiresEnrollment: true,
    requiresLicense: true
  },

  // CE Credit courses
  CE_COURSES: {
    allowedRoles: [USER_ROLES.HEALTHCARE_PROFESSIONAL, USER_ROLES.ADMIN],
    requiresPurchase: true,
    requiresEnrollment: true,
    requiresLicense: true,
    requiresCompletion: true // Must complete to earn credits
  },

  // Certification pathway
  CERTIFICATION: {
    allowedRoles: [USER_ROLES.HEALTHCARE_PROFESSIONAL, USER_ROLES.ADMIN],
    requiresPurchase: true,
    requiresEnrollment: true,
    requiresLicense: true,
    requiresPrerequisites: true,
    requiresExam: true
  }
};

// ============================================================================
// LICENSE TYPES (for healthcare professionals)
// ============================================================================
export const LICENSE_TYPES = {
  LMT: {
    code: 'LMT',
    name: 'Licensed Massage Therapist',
    description: 'State-licensed massage therapy professional',
    eligible: true
  },
  PT: {
    code: 'PT',
    name: 'Physical Therapist',
    description: 'Licensed physical therapist (PT or DPT)',
    eligible: true
  },
  DC: {
    code: 'DC',
    name: 'Doctor of Chiropractic',
    description: 'Licensed chiropractor',
    eligible: true
  },
  MD: {
    code: 'MD',
    name: 'Medical Doctor',
    description: 'Licensed physician (MD or DO)',
    eligible: true
  },
  DO: {
    code: 'DO',
    name: 'Doctor of Osteopathy',
    description: 'Licensed osteopathic physician',
    eligible: true
  },
  OT: {
    code: 'OT',
    name: 'Occupational Therapist',
    description: 'Licensed occupational therapist',
    eligible: true
  },
  ATC: {
    code: 'ATC',
    name: 'Athletic Trainer',
    description: 'Certified athletic trainer',
    eligible: true
  },
  RN: {
    code: 'RN',
    name: 'Registered Nurse',
    description: 'Licensed registered nurse with specialty in manual therapy',
    eligible: true
  },
  OTHER: {
    code: 'OTHER',
    name: 'Other Healthcare License',
    description: 'Other relevant healthcare license (subject to approval)',
    eligible: false, // Requires admin approval
    requiresApproval: true
  }
};

// ============================================================================
// PERMISSION HELPERS
// ============================================================================

/**
 * Check if user has specific permission
 */
export const hasPermission = (userRole, permission) => {
  const roleConfig = ROLE_CONFIG[userRole];
  return roleConfig?.permissions?.[permission] || false;
};

/**
 * Check if user can access content
 */
export const canAccessContent = (userRole, content) => {
  const roleConfig = ROLE_CONFIG[userRole];

  if (!roleConfig) return false;

  // Admin can access everything
  if (userRole === USER_ROLES.ADMIN) return true;

  // Check if role is in target audience
  if (!content.targetAudience.includes(userRole)) return false;

  // Check public content
  if (content.isPublic && !content.isPaid) {
    return roleConfig.permissions.viewPublicContent;
  }

  // Check paid content (assumes user has purchased)
  if (content.isPaid) {
    return roleConfig.permissions.viewPaidContent;
  }

  return false;
};

/**
 * Check if user can earn CE credits
 */
export const canEarnCECredits = (userRole) => {
  return hasPermission(userRole, 'earnCECredits');
};

/**
 * Check if user is certification eligible
 */
export const isCertificationEligible = (userRole, hasValidLicense = false) => {
  if (!hasPermission(userRole, 'certificationEligible')) return false;

  // Healthcare professionals need valid license
  if (userRole === USER_ROLES.HEALTHCARE_PROFESSIONAL) {
    return hasValidLicense;
  }

  return true;
};

/**
 * Get allowed content for user role
 */
export const getAllowedContent = (userRole, allContent) => {
  return allContent.filter(content => canAccessContent(userRole, content));
};

/**
 * Get user role display info
 */
export const getRoleDisplayInfo = (userRole) => {
  const roleConfig = ROLE_CONFIG[userRole];
  if (!roleConfig) return null;

  return {
    name: roleConfig.name,
    displayName: roleConfig.displayName,
    description: roleConfig.description,
    features: roleConfig.features,
    level: roleConfig.level
  };
};

/**
 * Check if user needs license verification
 */
export const requiresLicenseVerification = (userRole) => {
  return userRole === USER_ROLES.HEALTHCARE_PROFESSIONAL;
};

/**
 * Get dashboard route for user role
 */
export const getDashboardRoute = (userRole) => {
  const roleConfig = ROLE_CONFIG[userRole];
  return roleConfig?.landingPage || '/dashboard';
};

/**
 * Check if role can purchase content
 */
export const canPurchaseContent = (userRole) => {
  return hasPermission(userRole, 'purchaseCourses');
};

// ============================================================================
// SAMPLE USERS FOR TESTING
// ============================================================================
export const SAMPLE_USERS = [
  {
    uid: 'admin-001',
    email: 'admin@nmtsa.edu',
    displayName: 'Admin User',
    role: USER_ROLES.ADMIN,
    photoURL: null,
    profileComplete: true,
    createdAt: '2024-01-01T00:00:00.000Z',
    credentials: {
      type: null,
      verified: true
    }
  },
  {
    uid: 'pro-001',
    email: 'sarah.mitchell@example.com',
    displayName: 'Dr. Sarah Mitchell',
    role: USER_ROLES.HEALTHCARE_PROFESSIONAL,
    photoURL: 'https://i.pravatar.cc/150?img=5',
    profileComplete: true,
    createdAt: '2024-02-15T00:00:00.000Z',
    credentials: {
      type: LICENSE_TYPES.LMT.code,
      licenseNumber: 'LMT-12345',
      state: 'CA',
      verified: true,
      expirationDate: '2025-12-31'
    },
    ceCredits: {
      earned: 12.5,
      required: 24,
      year: 2024
    },
    enrolledCourses: ['ce-advanced-001', 'clinical-trigger-001'],
    certificationProgress: {
      enrolled: true,
      modulesCompleted: 3,
      totalModules: 12,
      progressPercent: 25
    }
  },
  {
    uid: 'pro-002',
    email: 'james.richardson@example.com',
    displayName: 'James Richardson',
    role: USER_ROLES.HEALTHCARE_PROFESSIONAL,
    photoURL: 'https://i.pravatar.cc/150?img=12',
    profileComplete: true,
    createdAt: '2024-03-10T00:00:00.000Z',
    credentials: {
      type: LICENSE_TYPES.PT.code,
      licenseNumber: 'PT-67890',
      state: 'NY',
      verified: true,
      expirationDate: '2026-06-30'
    },
    ceCredits: {
      earned: 8.0,
      required: 30,
      year: 2024
    },
    enrolledCourses: ['nmt-fundamentals-002', 'anatomy-muscles-001'],
    certificationProgress: null
  },
  {
    uid: 'client-001',
    email: 'john.doe@example.com',
    displayName: 'John Doe',
    role: USER_ROLES.CLIENT,
    photoURL: 'https://i.pravatar.cc/150?img=33',
    profileComplete: true,
    createdAt: '2024-04-05T00:00:00.000Z',
    credentials: null,
    enrolledCourses: ['client-premium-001'],
    wellnessGoals: [
      'Reduce chronic back pain',
      'Improve mobility',
      'Learn self-care techniques'
    ],
    therapyStartDate: '2024-03-01'
  },
  {
    uid: 'client-002',
    email: 'mary.johnson@example.com',
    displayName: 'Mary Johnson',
    role: USER_ROLES.CLIENT,
    photoURL: 'https://i.pravatar.cc/150?img=44',
    profileComplete: true,
    createdAt: '2024-05-12T00:00:00.000Z',
    credentials: null,
    enrolledCourses: ['client-basics-001', 'client-home-care-001'],
    wellnessGoals: [
      'Support family member in therapy',
      'Learn about NMT benefits',
      'Understand treatment process'
    ],
    relationshipToClient: 'Family Member'
  }
];

// ============================================================================
// ENROLLMENT & PROGRESS TRACKING
// ============================================================================
export const ENROLLMENT_STATUS = {
  NOT_ENROLLED: 'not-enrolled',
  ENROLLED: 'enrolled',
  IN_PROGRESS: 'in-progress',
  COMPLETED: 'completed',
  EXPIRED: 'expired'
};

export const PROGRESS_TRACKING = {
  VIDEO_WATCHED: 'video-watched',
  ARTICLE_READ: 'article-read',
  QUIZ_COMPLETED: 'quiz-completed',
  QUIZ_PASSED: 'quiz-passed',
  QUIZ_FAILED: 'quiz-failed',
  CERTIFICATE_EARNED: 'certificate-earned',
  CE_CREDITS_AWARDED: 'ce-credits-awarded'
};

/**
 * Sample enrollment data structure
 */
export const createEnrollment = (userId, contentId, userRole) => {
  return {
    enrollmentId: `enrollment-${Date.now()}`,
    userId,
    contentId,
    userRole,
    status: ENROLLMENT_STATUS.ENROLLED,
    enrolledAt: new Date().toISOString(),
    startedAt: null,
    completedAt: null,
    progress: {
      percentComplete: 0,
      lastAccessedAt: null,
      timeSpent: 0, // in minutes
      videosWatched: [],
      articlesRead: [],
      quizzesCompleted: []
    },
    ceCredits: {
      eligible: canEarnCECredits(userRole),
      awarded: false,
      creditsEarned: 0,
      certificateIssued: false,
      certificateUrl: null
    }
  };
};

export default {
  USER_ROLES,
  ROLE_CONFIG,
  CONTENT_ACCESS_RULES,
  LICENSE_TYPES,
  SAMPLE_USERS,
  ENROLLMENT_STATUS,
  PROGRESS_TRACKING,
  hasPermission,
  canAccessContent,
  canEarnCECredits,
  isCertificationEligible,
  getAllowedContent,
  getRoleDisplayInfo,
  requiresLicenseVerification,
  getDashboardRoute,
  canPurchaseContent,
  createEnrollment
};
