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
  Trash2,
  Video,
  FolderOpen
} from 'lucide-react';
import { db } from '../firebaseConfig';
import { collection, getDocs, doc, addDoc, updateDoc, deleteDoc, query, where, orderBy } from 'firebase/firestore';
import { CourseManagement } from './CourseManagement';
import { ContentManagement } from './ContentManagement';

interface ProfessionalPanelProps {
  currentUser: {
    uid: string;
    email: string;
    name: string;
  };
}

export function ProfessionalPanel({ currentUser }: ProfessionalPanelProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'content' | 'students' | 'materials'>('overview');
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
        totalStudents: 28,
        activeCourses: 5,
        completedCourses: 8,
        avgRating: 4.9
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
    <div className="container max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Professional Panel</h1>
        <p className="text-base text-muted-foreground">Manage your training programs and materials</p>
      </div>

      {/* Alerts */}
      {error && (
        <div className="bg-red-50 border-2 border-red-200 text-red-700 px-6 py-4 rounded-lg text-base">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-50 border-2 border-green-200 text-green-700 px-6 py-4 rounded-lg text-base">
          {success}
        </div>
      )}

      {/* Simple Navigation Tabs - BIG BUTTONS */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <Button
          variant={activeTab === 'courses' ? 'default' : 'outline'}
          onClick={() => setActiveTab('courses')}
          className="h-20 text-lg"
          size="lg"
        >
          <BookOpen className="h-6 w-6 mr-2" />
          My Courses
        </Button>
        <Button
          variant={activeTab === 'content' ? 'default' : 'outline'}
          onClick={() => setActiveTab('content')}
          className="h-20 text-lg"
          size="lg"
        >
          <Video className="h-6 w-6 mr-2" />
          Videos & Articles
        </Button>
        <Button
          variant={activeTab === 'overview' ? 'default' : 'outline'}
          onClick={() => setActiveTab('overview')}
          className="h-20 text-lg"
          size="lg"
        >
          <TrendingUp className="h-6 w-6 mr-2" />
          Overview
        </Button>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <Card className="p-6">
          <h2 className="text-xl font-bold mb-4">Quick Stats</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Total Participants</p>
              <p className="text-3xl font-bold text-blue-600">{stats.totalStudents}</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Active Programs</p>
              <p className="text-3xl font-bold text-green-600">{stats.activeCourses}</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Completed</p>
              <p className="text-3xl font-bold text-purple-600">{stats.completedCourses}</p>
            </div>
            <div className="p-4 bg-yellow-50 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Rating</p>
              <p className="text-3xl font-bold text-yellow-600">{stats.avgRating} ⭐</p>
            </div>
          </div>
        </Card>
      )}

      {activeTab === 'courses' && (
        <CourseManagement
          currentUser={currentUser}
          userRole="professional"
        />
      )}

      {activeTab === 'content' && (
        <ContentManagement
          currentUser={currentUser}
          userRole="professional"
        />
      )}
    </div>
  );
}
