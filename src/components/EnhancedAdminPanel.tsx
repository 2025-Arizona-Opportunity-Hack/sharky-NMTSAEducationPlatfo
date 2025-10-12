import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import {
  Shield,
  Users,
  Video,
  Folder,
  UserPlus,
  Lock,
  LayoutDashboard,
  BookOpen
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { AdminPanel } from './AdminPanel';
import { ContentManagement } from './ContentManagement';
import { ContentGroupManagement } from './ContentGroupManagement';
import { UserGroupManagement } from './UserGroupManagement';
import { AccessControlPanel } from './AccessControlPanel';
import { CourseManagement } from './CourseManagement';

interface EnhancedAdminPanelProps {
  currentUser: {
    uid: string;
    email: string;
    name: string;
  };
}

export function EnhancedAdminPanel({ currentUser }: EnhancedAdminPanelProps) {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="container max-w-full mx-auto p-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-3xl font-bold">Admin Dashboard</h1>
              <p className="text-muted-foreground">Complete platform administration and content management</p>
            </div>
          </div>

          <TabsList className="grid w-full grid-cols-3 lg:grid-cols-7 gap-2">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <LayoutDashboard className="h-4 w-4" />
              <span className="hidden sm:inline">Overview</span>
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Users</span>
            </TabsTrigger>
            <TabsTrigger value="courses" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              <span className="hidden sm:inline">Courses</span>
            </TabsTrigger>
            <TabsTrigger value="content" className="flex items-center gap-2">
              <Video className="h-4 w-4" />
              <span className="hidden sm:inline">Content</span>
            </TabsTrigger>
            <TabsTrigger value="content-groups" className="flex items-center gap-2">
              <Folder className="h-4 w-4" />
              <span className="hidden sm:inline">Groups</span>
            </TabsTrigger>
            <TabsTrigger value="user-groups" className="flex items-center gap-2">
              <UserPlus className="h-4 w-4" />
              <span className="hidden sm:inline">User Groups</span>
            </TabsTrigger>
            <TabsTrigger value="access" className="flex items-center gap-2">
              <Lock className="h-4 w-4" />
              <span className="hidden sm:inline">Access</span>
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card
              className="p-6 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setActiveTab('users')}
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-yellow-100 rounded-lg">
                  <Users className="h-8 w-8 text-yellow-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">User Management</h3>
                  <p className="text-sm text-muted-foreground">Manage user accounts and roles</p>
                </div>
              </div>
              <Button variant="link" className="mt-4 p-0">
                Manage Users →
              </Button>
            </Card>

            <Card
              className="p-6 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setActiveTab('courses')}
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <BookOpen className="h-8 w-8 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Course Management</h3>
                  <p className="text-sm text-muted-foreground">Create and manage courses & materials</p>
                </div>
              </div>
              <Button variant="link" className="mt-4 p-0">
                Manage Courses →
              </Button>
            </Card>

            <Card
              className="p-6 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setActiveTab('content')}
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-teal-100 rounded-lg">
                  <Video className="h-8 w-8 text-teal-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Content Library</h3>
                  <p className="text-sm text-muted-foreground">Upload and manage videos & articles</p>
                </div>
              </div>
              <Button variant="link" className="mt-4 p-0">
                Manage Content →
              </Button>
            </Card>

            <Card
              className="p-6 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setActiveTab('content-groups')}
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Folder className="h-8 w-8 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Content Groups</h3>
                  <p className="text-sm text-muted-foreground">Organize content into collections</p>
                </div>
              </div>
              <Button variant="link" className="mt-4 p-0">
                Manage Groups →
              </Button>
            </Card>

            <Card
              className="p-6 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setActiveTab('user-groups')}
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <UserPlus className="h-8 w-8 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">User Groups</h3>
                  <p className="text-sm text-muted-foreground">Create groups for batch access control</p>
                </div>
              </div>
              <Button variant="link" className="mt-4 p-0">
                Manage User Groups →
              </Button>
            </Card>

            <Card
              className="p-6 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setActiveTab('access')}
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-red-100 rounded-lg">
                  <Lock className="h-8 w-8 text-red-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Access Control</h3>
                  <p className="text-sm text-muted-foreground">Grant/revoke content permissions</p>
                </div>
              </div>
              <Button variant="link" className="mt-4 p-0">
                Manage Access →
              </Button>
            </Card>
          </div>

          {/* Quick Stats */}
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-4">Quick Start Guide</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h4 className="font-semibold">Manage Users</h4>
                  <p className="text-sm text-muted-foreground">
                    Invite users and assign roles (Admin, Professional, Client)
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h4 className="font-semibold">Upload Content</h4>
                  <p className="text-sm text-muted-foreground">
                    Add videos and articles with metadata, tags, and categories
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h4 className="font-semibold">Organize Content</h4>
                  <p className="text-sm text-muted-foreground">
                    Create content groups to bundle related materials together
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                  4
                </div>
                <div>
                  <h4 className="font-semibold">Create User Groups</h4>
                  <p className="text-sm text-muted-foreground">
                    Group users by category (parents, professionals, patients) for easier management
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                  5
                </div>
                <div>
                  <h4 className="font-semibold">Set Access Permissions</h4>
                  <p className="text-sm text-muted-foreground">
                    Grant access to specific users, roles, or user groups for private content
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="users">
          <AdminPanel currentUser={currentUser} />
        </TabsContent>

        <TabsContent value="courses">
          <CourseManagement currentUser={currentUser} userRole="admin" />
        </TabsContent>

        <TabsContent value="content">
          <ContentManagement currentUser={currentUser} userRole="admin" />
        </TabsContent>

        <TabsContent value="content-groups">
          <ContentGroupManagement currentUser={currentUser} />
        </TabsContent>

        <TabsContent value="user-groups">
          <UserGroupManagement currentUser={currentUser} />
        </TabsContent>

        <TabsContent value="access">
          <AccessControlPanel currentUser={currentUser} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
