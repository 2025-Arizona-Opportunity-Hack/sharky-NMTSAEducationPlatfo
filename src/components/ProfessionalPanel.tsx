import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Briefcase,
  Users,
  BookOpen,
  FileText,
  Calendar,
  Award,
  TrendingUp,
  Clock,
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';
import { db } from '../firebaseConfig';
import { collection, getDocs, doc, addDoc, updateDoc, deleteDoc, query, where, orderBy } from 'firebase/firestore';

interface ProfessionalPanelProps {
  currentUser: {
    uid: string;
    email: string;
    name: string;
  };
}

export function ProfessionalPanel({ currentUser }: ProfessionalPanelProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'students' | 'materials'>('overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Sample data - replace with actual Firestore queries
  const [stats, setStats] = useState({
    totalStudents: 0,
    activeCourses: 0,
    completedCourses: 0,
    avgRating: 0
  });

  useEffect(() => {
    loadProfessionalData();
  }, []);

  const loadProfessionalData = async () => {
    try {
      setLoading(true);
      // TODO: Load actual data from Firestore
      // For now, using sample data
      setStats({
        totalStudents: 45,
        activeCourses: 8,
        completedCourses: 12,
        avgRating: 4.7
      });
    } catch (error: any) {
      console.error('Error loading professional data:', error);
      setError('Failed to load data: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-3">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
          <p className="text-muted-foreground">Loading professional panel...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Briefcase className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Professional Panel</h1>
            <p className="text-muted-foreground">Manage your courses, students, and materials</p>
          </div>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Create New Course
        </Button>
      </div>

      {/* Alerts */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
          {success}
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Students</p>
              <p className="text-2xl font-bold">{stats.totalStudents}</p>
            </div>
            <Users className="h-8 w-8 text-blue-500" />
          </div>
          <div className="mt-2 flex items-center text-xs text-green-600">
            <TrendingUp className="h-3 w-3 mr-1" />
            +12% from last month
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Active Courses</p>
              <p className="text-2xl font-bold">{stats.activeCourses}</p>
            </div>
            <BookOpen className="h-8 w-8 text-green-500" />
          </div>
          <div className="mt-2 flex items-center text-xs text-blue-600">
            <Clock className="h-3 w-3 mr-1" />
            {stats.activeCourses} in progress
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Completed Courses</p>
              <p className="text-2xl font-bold">{stats.completedCourses}</p>
            </div>
            <Award className="h-8 w-8 text-purple-500" />
          </div>
          <div className="mt-2 flex items-center text-xs text-gray-600">
            <FileText className="h-3 w-3 mr-1" />
            Total lifetime
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Average Rating</p>
              <p className="text-2xl font-bold">{stats.avgRating} ⭐</p>
            </div>
            <Award className="h-8 w-8 text-yellow-500" />
          </div>
          <div className="mt-2 flex items-center text-xs text-green-600">
            <TrendingUp className="h-3 w-3 mr-1" />
            +0.3 from last month
          </div>
        </Card>
      </div>

      {/* Tabs Navigation */}
      <Card className="p-2">
        <div className="flex gap-2">
          <Button
            variant={activeTab === 'overview' ? 'default' : 'ghost'}
            onClick={() => setActiveTab('overview')}
            className="flex-1"
          >
            <TrendingUp className="h-4 w-4 mr-2" />
            Overview
          </Button>
          <Button
            variant={activeTab === 'courses' ? 'default' : 'ghost'}
            onClick={() => setActiveTab('courses')}
            className="flex-1"
          >
            <BookOpen className="h-4 w-4 mr-2" />
            My Courses
          </Button>
          <Button
            variant={activeTab === 'students' ? 'default' : 'ghost'}
            onClick={() => setActiveTab('students')}
            className="flex-1"
          >
            <Users className="h-4 w-4 mr-2" />
            Students
          </Button>
          <Button
            variant={activeTab === 'materials' ? 'default' : 'ghost'}
            onClick={() => setActiveTab('materials')}
            className="flex-1"
          >
            <FileText className="h-4 w-4 mr-2" />
            Materials
          </Button>
        </div>
      </Card>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Recent Activity
            </h3>
            <div className="space-y-4">
              {[
                { action: 'New student enrolled', course: 'Advanced Mathematics', time: '2 hours ago' },
                { action: 'Course material updated', course: 'Physics 101', time: '5 hours ago' },
                { action: 'Assignment submitted', course: 'Chemistry Basics', time: '1 day ago' },
                { action: 'New course created', course: 'Biology Lab', time: '2 days ago' }
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-accent/50 rounded-lg">
                  <div className="h-2 w-2 bg-primary rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.action}</p>
                    <p className="text-sm text-muted-foreground">{item.course}</p>
                    <p className="text-xs text-muted-foreground mt-1">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Upcoming Schedule */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Upcoming Schedule
            </h3>
            <div className="space-y-4">
              {[
                { title: 'Math Lecture', time: 'Today, 2:00 PM', students: 25 },
                { title: 'Physics Lab', time: 'Tomorrow, 10:00 AM', students: 18 },
                { title: 'Chemistry Workshop', time: 'Wed, 3:00 PM', students: 30 },
                { title: 'Biology Seminar', time: 'Thu, 11:00 AM', students: 22 }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-accent/50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.time}</p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    {item.students}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'courses' && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">My Courses</h3>
            <div className="flex gap-2">
              <Input placeholder="Search courses..." className="w-64" />
              <Button variant="outline">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: 'Advanced Mathematics', students: 32, progress: 75, status: 'active' },
              { title: 'Physics 101', students: 28, progress: 60, status: 'active' },
              { title: 'Chemistry Basics', students: 25, progress: 90, status: 'active' },
              { title: 'Biology Lab', students: 20, progress: 45, status: 'active' },
              { title: 'Calculus II', students: 18, progress: 100, status: 'completed' },
              { title: 'Organic Chemistry', students: 22, progress: 30, status: 'active' }
            ].map((course, index) => (
              <Card key={index} className="p-4 hover:shadow-lg transition-shadow">
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <h4 className="font-semibold">{course.title}</h4>
                    <span className={`text-xs px-2 py-1 rounded ${
                      course.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {course.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    {course.students} students
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Eye className="h-3 w-3 mr-1" />
                      View
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Edit className="h-3 w-3 mr-1" />
                      Edit
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Card>
      )}

      {activeTab === 'students' && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Students</h3>
            <Input placeholder="Search students..." className="w-64" />
          </div>

          <div className="space-y-3">
            {[
              { name: 'John Smith', course: 'Advanced Mathematics', progress: 85, status: 'active' },
              { name: 'Sarah Johnson', course: 'Physics 101', progress: 70, status: 'active' },
              { name: 'Mike Williams', course: 'Chemistry Basics', progress: 95, status: 'active' },
              { name: 'Emily Brown', course: 'Biology Lab', progress: 60, status: 'active' },
              { name: 'David Lee', course: 'Calculus II', progress: 100, status: 'completed' }
            ].map((student, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                <div className="flex-1">
                  <p className="font-medium">{student.name}</p>
                  <p className="text-sm text-muted-foreground">{student.course}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-medium">{student.progress}%</p>
                    <p className="text-xs text-muted-foreground">{student.status}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {activeTab === 'materials' && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Course Materials</h3>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Upload Material
            </Button>
          </div>

          <div className="space-y-3">
            {[
              { name: 'Lecture Notes - Week 1', type: 'PDF', size: '2.5 MB', course: 'Mathematics', date: '2024-01-15' },
              { name: 'Lab Manual', type: 'PDF', size: '5.8 MB', course: 'Physics', date: '2024-01-14' },
              { name: 'Practice Problems', type: 'DOC', size: '1.2 MB', course: 'Chemistry', date: '2024-01-13' },
              { name: 'Video Tutorial', type: 'MP4', size: '45 MB', course: 'Biology', date: '2024-01-12' },
              { name: 'Assignment Sheet', type: 'PDF', size: '800 KB', course: 'Calculus', date: '2024-01-11' }
            ].map((material, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                <div className="flex items-center gap-3">
                  <FileText className="h-8 w-8 text-blue-500" />
                  <div>
                    <p className="font-medium">{material.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {material.course} • {material.type} • {material.size}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">{material.date}</span>
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
