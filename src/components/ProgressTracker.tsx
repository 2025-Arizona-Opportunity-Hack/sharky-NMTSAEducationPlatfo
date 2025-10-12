import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import {
  CheckCircle2,
  Circle,
  Lock,
  Clock,
  Award,
  TrendingUp,
  Calendar,
  Target,
  Star,
  BookOpen,
  Video,
  FileText,
  Play
} from 'lucide-react';

interface CourseModule {
  id: string;
  title: string;
  type: 'video' | 'reading' | 'quiz' | 'assignment';
  duration: string;
  completed: boolean;
  locked: boolean;
  score?: number;
}

interface CourseProgress {
  courseId: string;
  courseTitle: string;
  instructor: string;
  totalModules: number;
  completedModules: number;
  totalDuration: string;
  timeSpent: string;
  ceCredits?: number;
  startedAt: string;
  lastAccessedAt: string;
  targetCompletionDate?: string;
  modules: CourseModule[];
}

const mockProgress: CourseProgress = {
  courseId: 'nmt-intro-001',
  courseTitle: 'Introduction to Neuromuscular Therapy',
  instructor: 'Dr. Sarah Mitchell, PhD, LMT, NMT-C',
  totalModules: 12,
  completedModules: 7,
  totalDuration: '6 hours',
  timeSpent: '3.5 hours',
  ceCredits: 6,
  startedAt: '2024-10-01',
  lastAccessedAt: '2 hours ago',
  targetCompletionDate: '2024-11-01',
  modules: [
    {
      id: 'm1',
      title: 'Welcome & Course Overview',
      type: 'video',
      duration: '10 min',
      completed: true,
      locked: false
    },
    {
      id: 'm2',
      title: 'History of Neuromuscular Therapy',
      type: 'video',
      duration: '25 min',
      completed: true,
      locked: false
    },
    {
      id: 'm3',
      title: 'Foundations of NMT',
      type: 'reading',
      duration: '15 min',
      completed: true,
      locked: false
    },
    {
      id: 'm4',
      title: 'Module 1 Quiz',
      type: 'quiz',
      duration: '10 min',
      completed: true,
      locked: false,
      score: 95
    },
    {
      id: 'm5',
      title: 'Understanding Muscle Anatomy',
      type: 'video',
      duration: '45 min',
      completed: true,
      locked: false
    },
    {
      id: 'm6',
      title: 'Trigger Point Theory',
      type: 'video',
      duration: '35 min',
      completed: true,
      locked: false
    },
    {
      id: 'm7',
      title: 'Pain Referral Patterns',
      type: 'reading',
      duration: '20 min',
      completed: true,
      locked: false
    },
    {
      id: 'm8',
      title: 'Module 2 Quiz',
      type: 'quiz',
      duration: '15 min',
      completed: false,
      locked: false
    },
    {
      id: 'm9',
      title: 'Clinical Assessment Techniques',
      type: 'video',
      duration: '50 min',
      completed: false,
      locked: false
    },
    {
      id: 'm10',
      title: 'Treatment Protocols',
      type: 'video',
      duration: '40 min',
      completed: false,
      locked: true
    },
    {
      id: 'm11',
      title: 'Case Studies',
      type: 'reading',
      duration: '30 min',
      completed: false,
      locked: true
    },
    {
      id: 'm12',
      title: 'Final Assessment',
      type: 'quiz',
      duration: '20 min',
      completed: false,
      locked: true
    }
  ]
};

export function ProgressTracker() {
  const progressPercentage = (mockProgress.completedModules / mockProgress.totalModules) * 100;
  const nextModule = mockProgress.modules.find(m => !m.completed && !m.locked);

  const getModuleIcon = (type: string) => {
    switch (type) {
      case 'video':
        return Video;
      case 'reading':
        return FileText;
      case 'quiz':
        return Target;
      case 'assignment':
        return BookOpen;
      default:
        return Circle;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'video':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300';
      case 'reading':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300';
      case 'quiz':
        return 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300';
      case 'assignment':
        return 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">{mockProgress.courseTitle}</h1>
        <p className="text-muted-foreground">Instructor: {mockProgress.instructor}</p>
      </div>

      {/* Overall Progress Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="h-6 w-6" />
            <Badge className="bg-white/20 text-white">
              {progressPercentage.toFixed(0)}%
            </Badge>
          </div>
          <p className="text-blue-100 text-sm mb-1">Overall Progress</p>
          <p className="text-2xl font-bold">
            {mockProgress.completedModules}/{mockProgress.totalModules}
          </p>
          <p className="text-blue-100 text-xs mt-1">modules completed</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0">
          <div className="flex items-center justify-between mb-2">
            <Clock className="h-6 w-6" />
          </div>
          <p className="text-purple-100 text-sm mb-1">Time Invested</p>
          <p className="text-2xl font-bold">{mockProgress.timeSpent}</p>
          <p className="text-purple-100 text-xs mt-1">of {mockProgress.totalDuration} total</p>
        </Card>

        {mockProgress.ceCredits && (
          <Card className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
            <div className="flex items-center justify-between mb-2">
              <Award className="h-6 w-6" />
            </div>
            <p className="text-green-100 text-sm mb-1">CE Credits</p>
            <p className="text-2xl font-bold">{mockProgress.ceCredits}</p>
            <p className="text-green-100 text-xs mt-1">upon completion</p>
          </Card>
        )}

        <Card className="p-6 bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="h-6 w-6" />
          </div>
          <p className="text-orange-100 text-sm mb-1">Target Date</p>
          <p className="text-2xl font-bold">
            {mockProgress.targetCompletionDate?.split('-')[2]}
          </p>
          <p className="text-orange-100 text-xs mt-1">
            {new Date(mockProgress.targetCompletionDate || '').toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
          </p>
        </Card>
      </div>

      {/* Progress Bar */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Course Progress</h3>
          <span className="text-sm font-semibold text-purple-600">
            {progressPercentage.toFixed(0)}% Complete
          </span>
        </div>
        <Progress value={progressPercentage} className="h-3" />
        <p className="text-sm text-muted-foreground mt-2">
          Last accessed {mockProgress.lastAccessedAt} • Started {mockProgress.startedAt}
        </p>
      </Card>

      {/* Continue Learning Section */}
      {nextModule && (
        <Card className="p-6 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border-2 border-purple-200 dark:border-purple-800">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
              <Play className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-2">Continue Learning</h3>
              <p className="text-muted-foreground mb-4">
                Pick up where you left off with: <span className="font-semibold">{nextModule.title}</span>
              </p>
              <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
                Continue Course
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Module List */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4">Course Modules</h3>
        <div className="space-y-3">
          {mockProgress.modules.map((module, index) => {
            const Icon = getModuleIcon(module.type);
            return (
              <div
                key={module.id}
                className={`flex items-center gap-4 p-4 rounded-lg border-2 transition-all ${
                  module.completed
                    ? 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20'
                    : module.locked
                    ? 'border-border bg-muted/30 opacity-60'
                    : 'border-purple-200 bg-purple-50 dark:border-purple-800 dark:bg-purple-900/20 hover:shadow-md cursor-pointer'
                }`}
              >
                {/* Status Icon */}
                <div className="flex-shrink-0">
                  {module.completed ? (
                    <div className="h-10 w-10 bg-green-500 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="h-6 w-6 text-white" />
                    </div>
                  ) : module.locked ? (
                    <div className="h-10 w-10 bg-gray-300 dark:bg-gray-700 rounded-full flex items-center justify-center">
                      <Lock className="h-6 w-6 text-gray-500 dark:text-gray-400" />
                    </div>
                  ) : (
                    <div className="h-10 w-10 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                      <Icon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                    </div>
                  )}
                </div>

                {/* Module Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm text-muted-foreground">Module {index + 1}</span>
                    <Badge variant="secondary" className="text-xs">
                      {module.type}
                    </Badge>
                  </div>
                  <h4 className="font-semibold line-clamp-1 mb-1">{module.title}</h4>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {module.duration}
                    </span>
                    {module.score !== undefined && (
                      <span className="flex items-center gap-1 text-green-600 dark:text-green-400">
                        <Star className="h-4 w-4 fill-current" />
                        Score: {module.score}%
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Button */}
                <div>
                  {module.completed ? (
                    <Button variant="outline" size="sm">
                      Review
                    </Button>
                  ) : module.locked ? (
                    <Button variant="outline" size="sm" disabled>
                      Locked
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                    >
                      {module.type === 'quiz' ? 'Take Quiz' : 'Start'}
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Study Tips */}
      <Card className="p-6 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
        <div className="flex gap-3">
          <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
              Study Tips for Success
            </p>
            <ul className="text-blue-700 dark:text-blue-300 space-y-1 list-disc list-inside">
              <li>Complete modules in sequential order for best comprehension</li>
              <li>Take notes during video lessons for CE credit documentation</li>
              <li>Review previous modules before quizzes</li>
              <li>Aim to complete at least 2-3 modules per week</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Achievement Milestones */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4">Achievement Milestones</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-6 w-6 text-green-500" />
            <div className="flex-1">
              <p className="font-medium">Course Started</p>
              <p className="text-sm text-muted-foreground">October 1, 2024</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-6 w-6 text-green-500" />
            <div className="flex-1">
              <p className="font-medium">50% Completion</p>
              <p className="text-sm text-muted-foreground">You're halfway there!</p>
            </div>
          </div>
          <div className="flex items-center gap-3 opacity-50">
            <Circle className="h-6 w-6 text-gray-400" />
            <div className="flex-1">
              <p className="font-medium">Course Completion</p>
              <p className="text-sm text-muted-foreground">Complete all modules</p>
            </div>
          </div>
          <div className="flex items-center gap-3 opacity-50">
            <Circle className="h-6 w-6 text-gray-400" />
            <div className="flex-1">
              <p className="font-medium">Certificate Earned</p>
              <p className="text-sm text-muted-foreground">Receive your CE certificate</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
