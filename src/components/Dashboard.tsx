import { useState, useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { CourseGrid } from './CourseGrid';
import { CourseMaterials } from './CourseMaterials';
import { ProfilePage } from './ProfilePage';
import { UserManagement } from './UserManagement';
import { AdminPanel } from './AdminPanel';
import AdminResourceUpload from './AdminResourceUpload';
import AdminResourceView from './AdminResourceView';
import { ProfessionalPanel } from './ProfessionalPanel';
import { ContentLibrary } from './ContentLibrary';
import { Button } from './ui/button';
import { Menu, X, LogOut } from 'lucide-react';
import { getUserProfile } from '../firebaseConfig';

interface DashboardProps {
  user: { email: string; name: string; uid: string; photoURL?: string | null };
  onLogout: () => void;
}

type ViewType = 'courses' | 'profile' | 'course-material' | 'user-management' | 'admin-panel' | 'professional-panel' | 'resource-view' | 'resource-upload';

export function Dashboard({ user, onLogout }: DashboardProps) {
  const [currentView, setCurrentView] = useState<ViewType>('courses');
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userRole, setUserRole] = useState<string>('client');
  const [userGroups, setUserGroups] = useState<string[]>([]);

  useEffect(() => {
    // Load user role and groups
    getUserProfile(user.uid).then(profile => {
      if (profile?.role) {
        setUserRole(profile.role);
      }
      if (profile?.userGroups) {
        setUserGroups(profile.userGroups);
      }
    }).catch(err => console.warn('Could not load user role:', err));
  }, [user.uid]);

  const handleBackToCourses = () => {
    setSelectedCourse(null);
    setCurrentView('courses');
  };

  const handleCourseSelect = (courseId: string) => {
    setSelectedCourse(courseId);
    setCurrentView('course-material');
  };

  const handleViewChange = (view: ViewType) => {
    setCurrentView(view);
    setSelectedCourse(null);
  };

  const handleNavigateToUpload = () => {
    setCurrentView('resource-upload');
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed lg:static inset-y-0 left-0 z-30 w-64 transform transition-transform duration-300 lg:transform-none ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <Sidebar
          user={user}
          userRole={userRole}
          onLogout={onLogout}
          currentView={currentView}
          onViewChange={handleViewChange}
          onClose={() => setSidebarOpen(false)}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header */}
        <div className="lg:hidden border-b border-border bg-background sticky top-0 z-10">
          <div className="px-4 py-3 flex items-center justify-between">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
            <h2>Learning Hub</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onLogout}
              title="Logout"
            >
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Desktop Header */}
        <div className="hidden lg:block border-b border-border bg-background sticky top-0 z-10">
          <div className="px-6 py-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Learning Hub</h2>
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground">{user.name}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={onLogout}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto">
          {currentView === 'profile' ? (
            <ProfilePage user={user} />
          ) : currentView === 'admin-panel' ? (
            <EnhancedAdminPanel currentUser={user} />
          ) : currentView === 'professional-panel' ? (
            <ProfessionalPanel currentUser={user} />
          ) : currentView === 'user-management' ? (
            <UserManagement currentUser={user} />
          ) : currentView === 'resource-view' ? (
            <AdminResourceView onNavigateToUpload={handleNavigateToUpload} />
          ) : currentView === 'resource-upload' && userRole === 'admin' ? (
            <AdminResourceUpload />
          ) : currentView === 'course-material' && selectedCourse ? (
            <CourseMaterials
              courseId={selectedCourse}
              onBack={handleBackToCourses}
            />
          ) : (
            <CourseGrid onCourseSelect={handleCourseSelect} />
          )}
        </div>
      </div>
    </div>
  );
}
