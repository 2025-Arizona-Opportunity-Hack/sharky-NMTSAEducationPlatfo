import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { BookOpen, Clock, Calendar } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { getCourses, getUserAssignments, getCourseById } from '../firebaseConfig';

interface CourseGridProps {
  onCourseSelect: (courseId: string) => void;
  currentUser?: {
    uid: string;
    name: string;
    email: string;
  };
}

export function CourseGrid({ onCourseSelect, currentUser }: CourseGridProps) {
  const [activeTab, setActiveTab] = useState<'general' | 'assigned'>('general');
  const [courses, setCourses] = useState<any[]>([]);
  const [assignedCourses, setAssignedCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  
  useEffect(() => {
    loadCourses();
  }, []);

  useEffect(() => {
    if (currentUser && activeTab === 'assigned') {
      loadAssignedCourses();
    }
  }, [currentUser, activeTab]);

  const loadCourses = async () => {
    try {
      setLoading(true);
      const coursesData = await getCourses();
      setCourses(coursesData);
    } catch (error) {
      console.error('Error loading courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadAssignedCourses = async () => {
    if (!currentUser) return;
    
    try {
      setLoading(true);
      const assignments = await getUserAssignments(currentUser.uid);
      
      // Get course details for each assignment
      const coursesWithAssignments = [];
      for (const assignment of assignments) {
        try {
          const course = await getCourseById((assignment as any).courseId);
          coursesWithAssignments.push({
            ...course,
            assignment: assignment,
            isAssigned: true,
            assignedDate: (assignment as any).assignedDate,
            dueDate: (assignment as any).dueDate,
            progress: (assignment as any).progress || 0
          });
        } catch (error) {
          console.error(`Error loading course ${(assignment as any).courseId}:`, error);
        }
      }

      setAssignedCourses(coursesWithAssignments);
    } catch (error) {
      console.error('Error loading assigned courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCourses = activeTab === 'general' 
    ? courses.filter(course => !course.isAssigned)
    : assignedCourses;

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto bg-[#F9FEFF]">
      <div className="mb-8">
        <h1 className="text-[#120836] text-4xl lg:text-5xl font-bold mb-4">My Programs</h1>
        <p className="text-[#252328] text-lg">
          Continue learning where you left off
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="mb-8">
        <div className="w-full lg:w-[calc((100%-2rem)/3)] md:w-[calc((100%-1rem)/2)] relative">
          <div className="w-full rounded-2xl overflow-hidden bg-gray-100/50 p-0.5">
            {/* Tabs container */}
            <div className="relative flex h-10">
              {/* Animated background slider */}
              <div
                className={`absolute inset-0 w-1/2 bg-white shadow-sm rounded-xl transition-transform duration-300 ease-out transform ${
                  activeTab === 'general' ? 'translate-x-0' : 'translate-x-full'
                }`}
              />
              
              {/* Buttons */}
              <Button
                variant="ghost"
                className={`relative z-10 flex-1 rounded-xl text-sm font-medium transition-colors duration-200 ${
                  activeTab === 'general' 
                    ? 'text-[#704EE6]' 
                    : 'text-[#252328] hover:text-[#704EE6]'
                }`}
                onClick={() => setActiveTab('general')}
              >
                General Programs
              </Button>
              <Button
                variant="ghost"
                className={`relative z-10 flex-1 rounded-xl text-sm font-medium transition-colors duration-200 ${
                  activeTab === 'assigned' 
                    ? 'text-[#704EE6]' 
                    : 'text-[#252328] hover:text-[#704EE6]'
                }`}
                onClick={() => setActiveTab('assigned')}
              >
                Assigned Content
              </Button>
            </div>
          </div>
        </div>
      </div>

      {activeTab === 'assigned' && loading ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="animate-spin h-8 w-8 border-4 border-[#704EE6] border-t-transparent rounded-full mb-4"></div>
          <p className="text-[#252328]">Loading assigned content...</p>
        </div>
      ) : activeTab === 'assigned' && filteredCourses.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-16 h-16 mb-4 rounded-full bg-[#E4D7F6] flex items-center justify-center">
            <Calendar className="h-8 w-8 text-[#704EE6]" />
          </div>
          <h3 className="text-lg font-semibold mb-2 text-[#120836]">No Assigned Content Yet</h3>
          <p className="text-[#252328] max-w-md">
            When your professional assigns you content or exercises, they will appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {filteredCourses.map((course) => (
            <Card
              key={course.id}
              className="overflow-hidden cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1 border border-[#E4D7F6] bg-[#F9FEFF]"
              onClick={() => onCourseSelect(course.id)}
            >
              {/* Course Image or Color Banner */}
              <div className={`h-32 ${course.color} relative`}>
                {course.imageUrl ? (
                  <>
                    <ImageWithFallback
                      src={course.imageUrl}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20" />
                  </>
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20" />
                )}
                <div className="absolute top-4 left-4">
                  <div className="h-10 w-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                    <BookOpen className="h-5 w-5 text-white" />
                  </div>
                </div>
              </div>

              {/* Course Info */}
              <div className="p-5 space-y-4">
                <div>
                  <h3 className="mb-1">{course.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {course.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>Instructor: {course.instructor}</span>
                </div>

                {course.isAssigned && course.dueDate && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Due: {new Date(course.dueDate).toLocaleDateString()}</span>
                  </div>
                )}

                {/* Progress */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span>{course.progress}%</span>
                  </div>
                  <Progress value={course.progress} />
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}