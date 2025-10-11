import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { CourseGrid } from './CourseGrid';
import { CourseMaterials } from './CourseMaterials';
import { Button } from './ui/button';
import { Menu, X, LogOut } from 'lucide-react';

interface DashboardProps {
  user: { email: string; name: string };
  onLogout: () => void;
}

export function Dashboard({ user, onLogout }: DashboardProps) {
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleBackToCourses = () => {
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
          onLogout={onLogout}
          selectedCourse={selectedCourse}
          onCourseSelect={setSelectedCourse}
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
          {selectedCourse ? (
            <CourseMaterials
              courseId={selectedCourse}
              onBack={handleBackToCourses}
            />
          ) : (
            <CourseGrid onCourseSelect={setSelectedCourse} />
          )}
        </div>
      </div>
    </div>
  );
}
