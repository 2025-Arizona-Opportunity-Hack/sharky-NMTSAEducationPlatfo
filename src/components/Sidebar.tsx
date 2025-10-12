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
import { ImageWithFallback } from './figma/ImageWithFallback';

type ViewType = 'courses' | 'profile' | 'course-material' | 'user-management' | 'admin-panel' | 'professional-panel';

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
      view: 'courses' as ViewType,
      active: false,
      onClick: () => {},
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
    <div className="h-full bg-sidebar flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-full flex justify-start">
              <ImageWithFallback
                src="/images/media/logo.jpg"
                alt="NMTSA Logo"
                className="h-8 w-auto object-contain rounded"
              />
            </div>
          </div>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-sidebar-foreground hover:bg-sidebar-border"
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
              variant="ghost"
              className={`w-full justify-start text-sidebar-foreground transition-all duration-200 ${
                item.active
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-accent/90'
                  : 'hover:bg-sidebar-border'
              }`}
              onClick={() => {
                item.onClick();
                onClose();
              }}
            >
              <item.icon className={`h-4 w-4 mr-3 ${item.active ? 'text-sidebar-accent-foreground' : 'text-sidebar-foreground'}`} />
              {item.label}
            </Button>
          ))}
        </div>
      </ScrollArea>

      <Separator className="border-sidebar-border" />

      {/* User Profile */}
      <div className="p-4 space-y-3">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback className="bg-sidebar-border text-sidebar-foreground">
              {user.name.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-sidebar-foreground truncate font-medium">
              {user.name}
            </p>
            <p className="text-xs text-sidebar-foreground/60 truncate">
              {user.email}
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-border border border-sidebar-border"
          onClick={onLogout}
        >
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  );
}
