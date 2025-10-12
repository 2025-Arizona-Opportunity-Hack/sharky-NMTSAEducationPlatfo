import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { BookOpen, Clock, DollarSign, Eye, Lock, RefreshCw } from 'lucide-react';
import { db } from '../firebaseConfig';
import { collection, getDocs, query, where, orderBy } from 'firebase/firestore';
import { Button } from './ui/button';

interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  thumbnail?: string;
  category?: string;
  isPublic: boolean;
  isPremium: boolean;
  price?: number;
  createdAt: any;
}

interface CourseGridProps {
  onCourseSelect: (courseId: string) => void;
  currentUser?: {
    uid: string;
    email: string;
    name: string;
  };
  userRole?: string;
}

export function CourseGrid({ onCourseSelect, currentUser, userRole }: CourseGridProps) {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadCourses();
  }, [currentUser?.uid, userRole]);

  const loadCourses = async () => {
    try {
      setLoading(true);
      setError('');
      const coursesRef = collection(db, 'courses');

      // Simple query - no index required
      const snapshot = await getDocs(coursesRef);
      let coursesList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Course[];

      // Filter for public courses only (client-side filtering)
      coursesList = coursesList.filter(course => course.isPublic === true);

      // Sort by date (client-side)
      coursesList.sort((a, b) => {
        const aTime = a.createdAt?.toMillis() || 0;
        const bTime = b.createdAt?.toMillis() || 0;
        return bTime - aTime;
      });

      setCourses(coursesList);
    } catch (error: any) {
      console.error('Error loading courses:', error);
      setError('Failed to load courses');
    } finally {
      setLoading(false);
    }
  };

  const getRandomColor = () => {
    const colors = [
      'bg-gradient-to-br from-blue-400 to-blue-600',
      'bg-gradient-to-br from-purple-400 to-purple-600',
      'bg-gradient-to-br from-green-400 to-green-600',
      'bg-gradient-to-br from-orange-400 to-orange-600',
      'bg-gradient-to-br from-pink-400 to-pink-600',
      'bg-gradient-to-br from-teal-400 to-teal-600',
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  if (loading) {
    return (
      <div className="p-6 lg:p-8 max-w-7xl mx-auto">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center space-y-3">
            <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
            <p className="text-muted-foreground">Loading courses...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Learning Programs</h1>
        <p className="text-base text-muted-foreground">
          Explore music therapy training and educational resources
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border-2 border-red-200 text-red-700 px-6 py-4 rounded-lg mb-6 text-base">
          {error}
        </div>
      )}

      {courses.length === 0 ? (
        <Card className="p-12 text-center">
          <BookOpen className="h-20 w-20 mx-auto mb-4 text-muted-foreground opacity-50" />
          <h3 className="text-xl font-semibold mb-2">No courses available yet</h3>
          <p className="text-base text-muted-foreground mb-4">New programs will appear here</p>
          <Button onClick={loadCourses} size="lg">
            <RefreshCw className="h-5 w-5 mr-2" />
            Refresh
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courses.map((course) => (
            <Card
              key={course.id}
              className="overflow-hidden cursor-pointer transition-all hover:shadow-xl"
              onClick={() => onCourseSelect(course.id)}
            >
              {/* Course Thumbnail or Color Banner */}
              {course.thumbnail ? (
                <div className="h-48 relative">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className={`h-48 ${getRandomColor()} relative flex items-center justify-center`}>
                  <BookOpen className="h-16 w-16 text-white opacity-30" />
                </div>
              )}

              {/* Course Info */}
              <div className="p-6 space-y-3">
                <div>
                  <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                  {course.isPremium && (
                    <span className="inline-block text-sm bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full font-semibold mb-2">
                      💰 ${course.price || 'Premium'}
                    </span>
                  )}
                  <p className="text-base text-muted-foreground line-clamp-3">
                    {course.description}
                  </p>
                </div>

                <div className="pt-2 border-t">
                  <p className="text-sm text-muted-foreground">
                    👤 {course.instructor}
                  </p>
                  {course.category && (
                    <p className="text-sm text-primary font-medium mt-1">
                      📚 {course.category}
                    </p>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
