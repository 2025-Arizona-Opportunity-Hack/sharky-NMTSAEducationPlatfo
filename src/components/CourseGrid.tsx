import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { courses } from '../lib/mockData';
import { BookOpen, Clock } from 'lucide-react';

interface CourseGridProps {
  onCourseSelect: (courseId: string) => void;
}

export function CourseGrid({ onCourseSelect }: CourseGridProps) {
  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1>My Courses</h1>
        <p className="text-muted-foreground">
          Continue learning where you left off
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <Card
            key={course.id}
            className="overflow-hidden cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1"
            onClick={() => onCourseSelect(course.id)}
          >
            {/* Course Color Banner */}
            <div className={`h-32 ${course.color} relative`}>
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20" />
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
    </div>
  );
}
