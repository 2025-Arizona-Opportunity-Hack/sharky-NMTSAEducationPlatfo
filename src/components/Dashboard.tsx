import { useState, useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { CourseGrid } from './CourseGrid';
import { CourseMaterials } from './CourseMaterials';
import { ProfilePage } from './ProfilePage';
import { UserManagement } from './UserManagement';
import { AdminPanel } from './AdminPanel';
import { ProfessionalPanel } from './ProfessionalPanel';
import { Calendar } from './Calendar';
import { Button } from './ui/button';
import { Menu, X, LogOut } from 'lucide-react';
import { getUserProfile } from '../firebaseConfig';

interface DashboardProps {
  user: { email: string; name: string; uid: string; photoURL?: string | null };
  onLogout: () => void;
}

type ViewType = 'courses' | 'profile' | 'course-material' | 'user-management' | 'admin-panel' | 'professional-panel' | 'calendar';

export function Dashboard({ user, onLogout }: DashboardProps) {
  const [currentView, setCurrentView] = useState<ViewType>('courses');
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userRole, setUserRole] = useState<string>('client');

  useEffect(() => {
    // Load user role
    getUserProfile(user.uid).then(profile => {
      if (profile?.role) {
        setUserRole(profile.role);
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
              aria-label={sidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="min-h-[44px] min-w-[44px]"
            >
              {sidebarOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </Button>
            <h2 className="text-base font-bold truncate px-2">NMTSA - Education Platform</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onLogout}
              aria-label="Logout"
              className="min-h-[44px] min-w-[44px]"
            >
              <LogOut className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* Desktop Header */}
        <div className="hidden lg:block border-b-2 border-border bg-background sticky top-0 z-10 shadow-sm">
          <div className="px-6 py-4 flex items-center justify-between">
            <h2 className="text-xl lg:text-2xl font-bold">NMTSA - Education Platform</h2>
            <div className="flex items-center gap-4">
              <span className="text-base font-medium text-foreground">{user.name}</span>
              <Button
                variant="outline"
                size="default"
                onClick={onLogout}
                className="min-h-[44px] text-base font-semibold"
                aria-label="Logout from account"
              >
                <LogOut className="h-4 w-4 mr-2" aria-hidden="true" />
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
            <AdminPanel currentUser={user} />
          ) : currentView === 'professional-panel' ? (
            <ProfessionalPanel currentUser={user} />
          ) : currentView === 'calendar' ? (
            <div className="p-6">
              <Calendar />
            </div>
          ) : currentView === 'user-management' ? (
            <UserManagement currentUser={user} />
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
