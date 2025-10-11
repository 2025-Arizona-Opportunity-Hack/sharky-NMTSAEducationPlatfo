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
import { ImageWithFallback } from './figma/ImageWithFallback';

type ViewType = 'programs' | 'program-details' | null;

interface SidebarProps {
  user: { email: string; name: string };
  onLogout: () => void;
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
  onClose: () => void;
}

export function Sidebar({
  user,
  onLogout,
  currentView,
  onNavigate,
  onClose,
}: SidebarProps) {
  const menuItems = [
    { icon: Home, label: 'Dashboard', active: currentView === 'programs', onClick: () => onNavigate('programs') },
    { icon: BookOpen, label: 'My Programs', active: currentView === 'programs', onClick: () => onNavigate('programs') },
    { icon: Calendar, label: 'Calendar', active: false, onClick: () => {} },
    { icon: FileText, label: 'Resources', active: false, onClick: () => {} },
    { icon: Settings, label: 'Settings', active: false, onClick: () => {} },
  ];

  return (
    <div className="h-full bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Header - Centered Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex flex-col items-center gap-3">
          {/* NMTSA Logo */}
          <div className="w-full flex justify-center">
            <ImageWithFallback
              src="/nmtsa-logo.png"
              alt="NMTSA Logo"
              className="h-20 w-auto object-contain"
            />
            <div className="h-16 w-16 bg-gradient-to-br from-[var(--primary-purple)] to-[var(--primary-orange)] rounded-2xl flex items-center justify-center shadow-lg hidden">
              <BookOpen className="h-8 w-8 text-white" />
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden absolute top-4 right-4"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Navigation with Icons */}
      <ScrollArea className="flex-1 px-4 py-6">
        <div className="space-y-2">
          {menuItems.map((item, index) => (
            <Button
              key={index}
              variant={item.active ? 'secondary' : 'ghost'}
              className={`w-full justify-start rounded-xl text-base ${
                item.active
                  ? 'bg-[var(--sidebar-accent)] text-[var(--primary-purple)] font-semibold shadow-sm'
                  : 'hover:bg-[var(--sidebar-accent)]/50'
              }`}
              onClick={() => {
                item.onClick();
                onClose();
              }}
            >
              <item.icon className="h-5 w-5 mr-3" />
              {item.label}
            </Button>
          ))}
        </div>
      </ScrollArea>

      <Separator />

      {/* User Profile Card */}
      <div className="p-4">
        <div className="bg-[var(--light-purple)] rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12 border-2 border-white shadow-md">
              <AvatarFallback className="bg-[var(--primary-purple)] text-white text-lg font-bold">
                {user.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[var(--text-dark)] truncate">
                {user.name}
              </p>
              <p className="text-xs text-[var(--text-gray)] truncate">
                {user.email}
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-start bg-white border-[var(--primary-purple)] text-[var(--primary-purple)] hover:bg-[var(--primary-purple)] hover:text-white"
            onClick={onLogout}
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}
