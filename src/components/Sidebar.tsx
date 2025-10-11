import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarFallback } from './ui/avatar';
import {
  BookOpen,
  Home,
  Calendar,
  FileText,
  Settings,
  LogOut,
  X,
} from 'lucide-react';
import { Separator } from './ui/separator';

interface SidebarProps {
  user: { email: string; name: string };
  onLogout: () => void;
  selectedCourse: string | null;
  onCourseSelect: (courseId: string | null) => void;
  onClose: () => void;
}

export function Sidebar({
  user,
  onLogout,
  selectedCourse,
  onCourseSelect,
  onClose,
}: SidebarProps) {
  const menuItems = [
    { icon: Home, label: 'Dashboard', active: !selectedCourse, onClick: () => onCourseSelect(null) },
    { icon: BookOpen, label: 'My Courses', active: false, onClick: () => onCourseSelect(null) },
    { icon: Calendar, label: 'Calendar', active: false, onClick: () => {} },
    { icon: FileText, label: 'Assignments', active: false, onClick: () => {} },
    { icon: Settings, label: 'Settings', active: false, onClick: () => {} },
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
          {menuItems.map((item, index) => (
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
