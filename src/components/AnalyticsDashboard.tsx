import { Card } from './ui/card';
import { Badge } from './ui/badge';
import {
  Users,
  TrendingUp,
  Award,
  DollarSign,
  BookOpen,
  Clock,
  Target,
  Activity,
  Download,
  Eye,
  MessageSquare,
  Heart,
  ArrowUp,
  ArrowDown
} from 'lucide-react';

export function AnalyticsDashboard() {
  // Mock analytics data
  const stats = {
    totalStudents: 5234,
    studentsChange: 12.5,
    activeUsers: 892,
    activeUsersChange: 8.3,
    courseCompletions: 1456,
    completionsChange: 15.2,
    ceCreditsIssued: 3892,
    creditsChange: 22.7,
    revenue: 48920,
    revenueChange: -5.4,
    avgEngagement: 87.3,
    engagementChange: 3.8
  };

  const topCourses = [
    { name: 'Introduction to NMT', enrollments: 1234, completion: 78, rating: 4.9 },
    { name: 'Advanced Trigger Point Therapy', enrollments: 892, completion: 65, rating: 4.8 },
    { name: 'Lower Back Pain Protocols', enrollments: 756, completion: 82, rating: 4.9 },
    { name: 'Muscular System Anatomy', enrollments: 634, completion: 71, rating: 4.7 },
    { name: 'Client Education Basics', enrollments: 567, completion: 88, rating: 4.8 }
  ];

  const weeklyActivity = [
    { day: 'Mon', students: 120, courses: 45 },
    { day: 'Tue', students: 150, courses: 52 },
    { day: 'Wed', students: 180, courses: 68 },
    { day: 'Thu', students: 165, courses: 61 },
    { day: 'Fri', students: 140, courses: 48 },
    { day: 'Sat', students: 95, courses: 32 },
    { day: 'Sun', students: 85, courses: 28 }
  ];

  const userDemographics = {
    professionals: 3567,
    clients: 1667
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Analytics Dashboard</h1>
        <p className="text-muted-foreground">
          Platform performance and engagement metrics
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Total Students */}
        <Card className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
          <div className="flex items-center justify-between mb-4">
            <div className="h-12 w-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <Users className="h-6 w-6" />
            </div>
            <Badge className="bg-white/20 text-white flex items-center gap-1">
              {stats.studentsChange > 0 ? (
                <ArrowUp className="h-3 w-3" />
              ) : (
                <ArrowDown className="h-3 w-3" />
              )}
              {Math.abs(stats.studentsChange)}%
            </Badge>
          </div>
          <p className="text-blue-100 text-sm mb-1">Total Students</p>
          <p className="text-3xl font-bold">{stats.totalStudents.toLocaleString()}</p>
          <p className="text-blue-100 text-xs mt-2">Since launch</p>
        </Card>

        {/* Active Users */}
        <Card className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0">
          <div className="flex items-center justify-between mb-4">
            <div className="h-12 w-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <Activity className="h-6 w-6" />
            </div>
            <Badge className="bg-white/20 text-white flex items-center gap-1">
              <ArrowUp className="h-3 w-3" />
              {stats.activeUsersChange}%
            </Badge>
          </div>
          <p className="text-purple-100 text-sm mb-1">Active Users</p>
          <p className="text-3xl font-bold">{stats.activeUsers.toLocaleString()}</p>
          <p className="text-purple-100 text-xs mt-2">Last 30 days</p>
        </Card>

        {/* Course Completions */}
        <Card className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
          <div className="flex items-center justify-between mb-4">
            <div className="h-12 w-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <Target className="h-6 w-6" />
            </div>
            <Badge className="bg-white/20 text-white flex items-center gap-1">
              <ArrowUp className="h-3 w-3" />
              {stats.completionsChange}%
            </Badge>
          </div>
          <p className="text-green-100 text-sm mb-1">Completions</p>
          <p className="text-3xl font-bold">{stats.courseCompletions.toLocaleString()}</p>
          <p className="text-green-100 text-xs mt-2">This month</p>
        </Card>

        {/* CE Credits Issued */}
        <Card className="p-6 bg-gradient-to-br from-yellow-500 to-yellow-600 text-white border-0">
          <div className="flex items-center justify-between mb-4">
            <div className="h-12 w-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <Award className="h-6 w-6" />
            </div>
            <Badge className="bg-white/20 text-white flex items-center gap-1">
              <ArrowUp className="h-3 w-3" />
              {stats.creditsChange}%
            </Badge>
          </div>
          <p className="text-yellow-100 text-sm mb-1">CE Credits Issued</p>
          <p className="text-3xl font-bold">{stats.ceCreditsIssued.toLocaleString()}</p>
          <p className="text-yellow-100 text-xs mt-2">All time</p>
        </Card>

        {/* Revenue */}
        <Card className="p-6 bg-gradient-to-br from-indigo-500 to-indigo-600 text-white border-0">
          <div className="flex items-center justify-between mb-4">
            <div className="h-12 w-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <DollarSign className="h-6 w-6" />
            </div>
            <Badge className="bg-white/20 text-white flex items-center gap-1">
              <ArrowDown className="h-3 w-3" />
              {Math.abs(stats.revenueChange)}%
            </Badge>
          </div>
          <p className="text-indigo-100 text-sm mb-1">Revenue (Non-Profit)</p>
          <p className="text-3xl font-bold">${(stats.revenue / 1000).toFixed(1)}k</p>
          <p className="text-indigo-100 text-xs mt-2">This month</p>
        </Card>

        {/* Avg Engagement */}
        <Card className="p-6 bg-gradient-to-br from-pink-500 to-pink-600 text-white border-0">
          <div className="flex items-center justify-between mb-4">
            <div className="h-12 w-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <TrendingUp className="h-6 w-6" />
            </div>
            <Badge className="bg-white/20 text-white flex items-center gap-1">
              <ArrowUp className="h-3 w-3" />
              {stats.engagementChange}%
            </Badge>
          </div>
          <p className="text-pink-100 text-sm mb-1">Avg Engagement</p>
          <p className="text-3xl font-bold">{stats.avgEngagement}%</p>
          <p className="text-pink-100 text-xs mt-2">Course completion rate</p>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Activity Chart */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Weekly Activity</h3>
          <div className="space-y-4">
            {weeklyActivity.map((day) => {
              const maxValue = Math.max(...weeklyActivity.map(d => d.students));
              const percentage = (day.students / maxValue) * 100;
              return (
                <div key={day.day}>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="font-medium">{day.day}</span>
                    <div className="flex items-center gap-4 text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {day.students}
                      </span>
                      <span className="flex items-center gap-1">
                        <BookOpen className="h-4 w-4" />
                        {day.courses}
                      </span>
                    </div>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* User Demographics */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">User Demographics</h3>
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="h-10 w-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                    <Award className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <span className="font-medium">Healthcare Professionals</span>
                </div>
                <span className="font-bold text-xl">{userDemographics.professionals.toLocaleString()}</span>
              </div>
              <div className="h-3 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 to-purple-600"
                  style={{
                    width: `${(userDemographics.professionals / stats.totalStudents) * 100}%`
                  }}
                />
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                {((userDemographics.professionals / stats.totalStudents) * 100).toFixed(1)}% of total users
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="h-10 w-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <Heart className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span className="font-medium">Clients & Families</span>
                </div>
                <span className="font-bold text-xl">{userDemographics.clients.toLocaleString()}</span>
              </div>
              <div className="h-3 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-blue-600"
                  style={{
                    width: `${(userDemographics.clients / stats.totalStudents) * 100}%`
                  }}
                />
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                {((userDemographics.clients / stats.totalStudents) * 100).toFixed(1)}% of total users
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Top Performing Courses */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4">Top Performing Courses</h3>
        <div className="space-y-4">
          {topCourses.map((course, index) => (
            <div key={course.name} className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg">
              <div className="h-10 w-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                #{index + 1}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold line-clamp-1 mb-1">{course.name}</h4>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {course.enrollments.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Target className="h-4 w-4" />
                    {course.completion}% completion
                  </span>
                  <span className="flex items-center gap-1">
                    ⭐ {course.rating}
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <Badge className="bg-green-500 text-white">Popular</Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Platform Engagement Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <Eye className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">2.4M</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">Page Views</p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <Download className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">12.8K</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">Resource Downloads</p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <MessageSquare className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">3.2K</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">Forum Posts</p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
              <Clock className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">4.2h</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">Avg Time Spent</p>
        </Card>
      </div>
    </div>
  );
}
