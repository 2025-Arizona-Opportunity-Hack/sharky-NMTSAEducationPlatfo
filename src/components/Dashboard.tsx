import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { ProgramsView } from './ProgramsView';
import { ProgramMaterials } from './ProgramMaterials';
import { Button } from './ui/button';
import { Menu, X } from 'lucide-react';

interface DashboardProps {
  user: { email: string; name: string };
  onLogout: () => void;
}

type ViewType = 'programs' | 'program-details' | null; w

export function Dashboard({ user, onLogout }: DashboardProps) {
  const [currentView, setCurrentView] = useState<ViewType>('programs');
  const [selectedProgram, setSelectedProgram] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleProgramSelect = (programId: string) => {
    setSelectedProgram(programId);
    setCurrentView('program-details');
  };

  const handleBackToPrograms = () => {
    setSelectedProgram(null);
    setCurrentView('programs');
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
          currentView={currentView}
          onNavigate={(view) => {
            setCurrentView(view);
            setSelectedProgram(null);
          }}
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
            <h2>NMTSA Portal</h2>
            <div className="w-10" /> {/* Spacer for centering */}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto">
          {currentView === 'program-details' && selectedProgram ? (
            <ProgramMaterials
              programId={selectedProgram}
              onBack={handleBackToPrograms}
            />
          ) : currentView === 'programs' ? (
            <ProgramsView onProgramSelect={handleProgramSelect} />
          ) : null}
        </div>
      </div>
    </div>
  );
}
