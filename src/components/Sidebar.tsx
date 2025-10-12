import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarFallback } from './ui/avatar';
import {
  BookOpen,
  Home,
  Calendar,
  FileText,
  User,
  LogOut,
  X,
  Users,
  Shield,
  Briefcase,
  Library,
} from 'lucide-react';
import { Separator } from './ui/separator';

<<<<<<< HEAD
type ViewType = 'courses' | 'profile' | 'course-material' | 'user-management' | 'admin-panel' | 'professional-panel' | 'resource-view' | 'resource-upload';
=======
type ViewType = 'courses' | 'profile' | 'course-material' | 'user-management' | 'admin-panel' | 'professional-panel' | 'content-library';
>>>>>>> 7bf031703bc3bbdcfe167c8564393505e9a0bc9d

interface SidebarProps {
  user: { email: string; name: string };
  userRole: string;
  onLogout: () => void;
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  onClose: () => void;
}

export function Sidebar({
  user,
  userRole,
  onLogout,
  currentView,
  onViewChange,
  onClose,
}: SidebarProps) {
  const menuItems = [
    {
      icon: FileText,
      label: 'Learning Resources',
      view: 'resource-view' as ViewType,
      active: currentView === 'resource-view',
      onClick: () => onViewChange('resource-view'),
      visible: true
    },
    {
      icon: Home,
      label: 'Dashboard',
      view: 'courses' as ViewType,
      active: currentView === 'courses',
      onClick: () => onViewChange('courses'),
      visible: true
    },
    {
      icon: Library,
      label: 'Content Library',
      view: 'content-library' as ViewType,
      active: currentView === 'content-library',
      onClick: () => onViewChange('content-library'),
      visible: true
    },
    {
      icon: BookOpen,
      label: 'My Courses',
      view: 'courses' as ViewType,
      active: currentView === 'courses' && currentView !== 'content-library',
      onClick: () => onViewChange('courses'),
      visible: true
    },
    {
      icon: User,
      label: 'Profile',
      view: 'profile' as ViewType,
      active: currentView === 'profile',
      onClick: () => onViewChange('profile'),
      visible: true
    },
    {
      icon: Shield,
      label: 'Admin Panel',
      view: 'admin-panel' as ViewType,
      active: currentView === 'admin-panel',
      onClick: () => onViewChange('admin-panel'),
      visible: userRole === 'admin'
    },
    {
      icon: Briefcase,
      label: 'Professional Panel',
      view: 'professional-panel' as ViewType,
      active: currentView === 'professional-panel',
      onClick: () => onViewChange('professional-panel'),
      visible: userRole === 'professional' || userRole === 'admin'
    },
    {
      icon: Users,
      label: 'User Management',
      view: 'user-management' as ViewType,
      active: currentView === 'user-management',
      onClick: () => onViewChange('user-management'),
      visible: userRole === 'admin'
    },
    {
      icon: Calendar,
      label: 'Calendar',
      view: 'courses' as ViewType,
      active: false,
      onClick: () => {},
      visible: false
    },
    {
      icon: FileText,
      label: 'Assignments',
      view: 'courses' as ViewType,
      active: false,
      onClick: () => {},
      visible: false
    },
  ];

  return (
    <div className="h-full bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-sidebar-primary rounded-lg flex items-center justify-center">
              <BookOpen className="h-4 w-4 text-sidebar-primary-foreground" />
            </div>
            <span className="text-sidebar-foreground">Learning Hub</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3 py-4">
        <div className="space-y-1">
          {menuItems.filter(item => item.visible).map((item, index) => (
            <Button
              key={index}
              variant={item.active ? 'secondary' : 'ghost'}
              className="w-full justify-start"
              onClick={() => {
                item.onClick();
                onClose();
              }}
            >
              <item.icon className="h-4 w-4 mr-3" />
              {item.label}
            </Button>
          ))}
        </div>
      </ScrollArea>

      <Separator />

      {/* User Profile */}
      <div className="p-4 space-y-3">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback className="bg-sidebar-accent text-sidebar-accent-foreground">
              {user.name.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-sidebar-foreground truncate">
              {user.name}
            </p>
            <p className="text-xs text-sidebar-foreground/60 truncate">
              {user.email}
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="w-full justify-start"
          onClick={onLogout}
        >
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  );
}
