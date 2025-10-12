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
} from 'lucide-react';
import { Separator } from './ui/separator';

type ViewType = 'courses' | 'profile' | 'course-material' | 'user-management' | 'admin-panel' | 'professional-panel' | 'calendar';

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
      icon: Home,
      label: 'Dashboard',
      view: 'courses' as ViewType,
      active: currentView === 'courses',
      onClick: () => onViewChange('courses'),
      visible: true
    },
    {
      icon: BookOpen,
      label: 'My Courses',
      view: 'courses' as ViewType,
      active: currentView === 'courses',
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
      view: 'calendar' as ViewType,
      active: currentView === 'calendar',
      onClick: () => onViewChange('calendar'),
      visible: true
    },
    {
      icon: FileText,
      label: 'Assignments',
      view: 'courses' as ViewType,
      active: false,
      onClick: () => {},
      visible: true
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
            <span className="text-sidebar-foreground font-semibold">NMTSA</span>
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
        <nav aria-label="Main navigation">
          <div className="space-y-1">
            {menuItems.filter(item => item.visible).map((item, index) => (
              <Button
                key={index}
                variant={item.active ? 'secondary' : 'ghost'}
                className="w-full justify-start text-base min-h-[44px] font-medium"
                onClick={() => {
                  item.onClick();
                  onClose();
                }}
                aria-label={item.label}
                aria-current={item.active ? 'page' : undefined}
              >
                <item.icon className="h-5 w-5 mr-3" aria-hidden="true" />
                {item.label}
              </Button>
            ))}
          </div>
        </nav>
      </ScrollArea>

      <Separator />

      {/* User Profile */}
      <div className="p-4 space-y-3">
        <div className="flex items-center gap-3" role="group" aria-label="User profile">
          <Avatar>
            <AvatarFallback className="bg-sidebar-accent text-sidebar-accent-foreground text-lg font-bold">
              {user.name.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-base font-semibold text-sidebar-foreground truncate">
              {user.name}
            </p>
            <p className="text-sm text-sidebar-foreground/70 truncate">
              {user.email}
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          size="default"
          className="w-full justify-start min-h-[44px] text-base font-medium"
          onClick={onLogout}
          aria-label="Logout from account"
        >
          <LogOut className="h-4 w-4 mr-2" aria-hidden="true" />
          Logout
        </Button>
      </div>
    </div>
  );
}
