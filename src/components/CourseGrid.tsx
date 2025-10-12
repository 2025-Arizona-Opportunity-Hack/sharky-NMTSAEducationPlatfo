import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { courses } from '../lib/mockData';
import {
  BookOpen,
  Clock,
  Heart,
  Users,
  Award,
  TrendingUp,
  Filter,
  Search,
  Star,
  GraduationCap,
  Activity,
  Sparkles
} from 'lucide-react';

interface CourseGridProps {
  onCourseSelect: (courseId: string) => void;
}

export function CourseGrid({ onCourseSelect }: CourseGridProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'professional' | 'client'>('all');

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Your Learning Journey</h1>
          <p className="text-base md:text-lg text-muted-foreground">
            Continue building your expertise in Neuromuscular Therapy
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <label htmlFor="course-search" className="sr-only">Search courses</label>
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none" aria-hidden="true" />
              <input
                id="course-search"
                type="text"
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-base border-2 border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                aria-label="Search courses"
              />
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Course filters">
              <Button
                variant={selectedFilter === 'all' ? 'default' : 'outline'}
                onClick={() => setSelectedFilter('all')}
                className="gap-2 text-base min-h-[44px]"
                aria-pressed={selectedFilter === 'all'}
              >
                <Filter className="h-4 w-4" aria-hidden="true" />
                All Courses
              </Button>
              <Button
                variant={selectedFilter === 'professional' ? 'default' : 'outline'}
                onClick={() => setSelectedFilter('professional')}
                className="gap-2 text-base min-h-[44px]"
                aria-pressed={selectedFilter === 'professional'}
              >
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                Professional
              </Button>
              <Button
                variant={selectedFilter === 'client' ? 'default' : 'outline'}
                onClick={() => setSelectedFilter('client')}
                className="gap-2 text-base min-h-[44px]"
                aria-pressed={selectedFilter === 'client'}
              >
                <Users className="h-4 w-4" aria-hidden="true" />
                Client
              </Button>
            </div>
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
          {filteredCourses.map((course) => (
            <Card
              key={course.id}
              role="listitem"
              className="group overflow-hidden cursor-pointer transition-all hover:shadow-2xl hover:-translate-y-1 border-2 hover:border-purple-400 dark:hover:border-purple-600 focus-within:ring-2 focus-within:ring-purple-500 focus-within:ring-offset-2"
              onClick={() => onCourseSelect(course.id)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onCourseSelect(course.id);
                }
              }}
              aria-label={`${course.title} course, ${course.progress}% complete`}
            >
              {/* Course Image/Banner */}
              <div className="h-48 relative overflow-hidden">
                {course.image ? (
                  <>
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/20 to-black/40" />
                  </>
                ) : (
                  <>
                    <div className={`h-full ${course.color}`}></div>
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/20 to-black/40" />
                  </>
                )}

                {/* Badges */}
                <div className="absolute top-4 right-4 flex gap-2">
                  {course.id.includes('client') && (
                    <Badge className="bg-orange-500 hover:bg-orange-600 text-white">
                      Client Education
                    </Badge>
                  )}
                  {course.id.includes('ce-') && (
                    <Badge className="bg-green-500 hover:bg-green-600 text-white">
                      CE Credits
                    </Badge>
                  )}
                  {course.id.includes('intro') && (
                    <Badge className="bg-blue-500 hover:bg-blue-600 text-white flex items-center gap-1">
                      <Sparkles className="h-3 w-3" />
                      Free
                    </Badge>
                  )}
                </div>

                {/* Icon */}
                <div className="absolute bottom-4 left-4">
                  <div className="h-14 w-14 bg-white/20 backdrop-blur-lg rounded-xl flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform">
                    {course.id.includes('clinical') ? (
                      <Activity className="h-7 w-7 text-white" />
                    ) : course.id.includes('anatomy') ? (
                      <Users className="h-7 w-7 text-white" />
                    ) : course.id.includes('client') ? (
                      <Heart className="h-7 w-7 text-white" />
                    ) : (
                      <BookOpen className="h-7 w-7 text-white" />
                    )}
                  </div>
                </div>
              </div>

              {/* Course Content */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2 line-clamp-2 group-hover:text-purple-600 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {course.description}
                  </p>
                </div>

                {/* Instructor */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="h-8 w-8 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                    {course.instructor.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <span className="line-clamp-1">{course.instructor}</span>
                </div>

                {/* Stats Row */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>45m</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span>4.9</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>234</span>
                  </div>
                </div>

                {/* Progress */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground font-medium">Your Progress</span>
                    <span className="font-semibold text-purple-600">{course.progress}%</span>
                  </div>
                  <Progress value={course.progress} className="h-2" />
                </div>

                {/* CTA Button */}
                <Button
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white text-base font-semibold min-h-[44px] shadow-md hover:shadow-lg transition-all"
                  aria-label={course.progress === 0 ? `Start ${course.title} course` : `Continue ${course.title} course`}
                >
                  {course.progress === 0 ? 'Start Course' : 'Continue Learning'}
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <div className="h-20 w-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No courses found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
