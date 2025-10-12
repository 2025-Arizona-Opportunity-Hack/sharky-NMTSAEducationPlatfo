import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Shield,
  Users,
  Crown,
  Briefcase,
  User as UserIcon,
  Search,
  RefreshCw,
  AlertCircle,
  BookOpen,
  UserPlus
} from 'lucide-react';
import { db } from '../firebaseConfig';
import { collection, getDocs, doc, updateDoc, query, orderBy } from 'firebase/firestore';
import { AssignmentModal } from './AssignmentModal';
import { courses } from '../lib/mockData';

interface AdminPanelProps {
  currentUser: {
    uid: string;
    email: string;
    name: string;
  };
}

export function AdminPanel({ currentUser }: AdminPanelProps) {
  const [users, setUsers] = useState<any[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [updating, setUpdating] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'admin' | 'professional' | 'client'>('all');
  const [activeTab, setActiveTab] = useState<'users' | 'courses'>('users');
  const [assignmentModal, setAssignmentModal] = useState<{
    isOpen: boolean;
    course: any;
  }>({ isOpen: false, course: null });

  useEffect(() => {
    loadUsers();
  }, []);

  useEffect(() => {
    filterUsers();
  }, [users, searchTerm, roleFilter]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError('');
      const usersRef = collection(db, 'users');
      const q = query(usersRef, orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      const usersList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setUsers(usersList);
      console.log('Loaded users:', usersList.length);
    } catch (error: any) {
      console.error('Error loading users:', error);
      setError('Failed to load users: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const filterUsers = () => {
    let filtered = [...users];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(user =>
        user.displayName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply role filter
    if (roleFilter !== 'all') {
      filtered = filtered.filter(user => user.role === roleFilter);
    }

    setFilteredUsers(filtered);
  };

  const updateUserRole = async (userId: string, newRole: 'admin' | 'professional' | 'client') => {
    try {
      setUpdating(userId);
      setError('');
      setSuccess('');

      const userRef = doc(db, 'users', userId);
      await updateDoc(userRef, {
        role: newRole,
        updatedAt: new Date().toISOString()
      });

      setSuccess(`User role updated to ${newRole} successfully!`);
      await loadUsers(); // Reload users

      // Auto-hide success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);
    } catch (error: any) {
      console.error('Error updating role:', error);
      setError('Failed to update role: ' + error.message);
    } finally {
      setUpdating(null);
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin':
        return <Crown className="h-4 w-4 text-yellow-500" />;
      case 'professional':
        return <Briefcase className="h-4 w-4 text-blue-500" />;
      default:
        return <UserIcon className="h-4 w-4 text-gray-500" />;
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'admin':
        return 'Administrator';
      case 'professional':
        return 'Professional/Specialist';
      default:
        return 'Client/User';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'professional':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleOpenAssignmentModal = (course: any) => {
    setAssignmentModal({ isOpen: true, course });
  };

  const handleCloseAssignmentModal = () => {
    setAssignmentModal({ isOpen: false, course: null });
  };

  const handleAssignmentComplete = () => {
    setSuccess('Course assigned successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  const stats = {
    total: users.length,
    admins: users.filter(u => u.role === 'admin').length,
    professionals: users.filter(u => u.role === 'professional').length,
    clients: users.filter(u => u.role === 'client').length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-3">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
          <p className="text-muted-foreground">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Shield className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Admin Panel</h1>
            <p className="text-muted-foreground">Manage users and roles</p>
          </div>
        </div>
        <Button onClick={loadUsers} variant="outline" size="sm">
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Alerts */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded flex items-start gap-2">
          <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
          {success}
        </div>
      )}

      {/* Tabs Navigation */}
      <Card className="p-2">
        <div className="flex gap-2">
          <Button
            variant={activeTab === 'users' ? 'default' : 'ghost'}
            onClick={() => setActiveTab('users')}
            className="flex-1"
          >
            <Users className="h-4 w-4 mr-2" />
            User Management
          </Button>
          <Button
            variant={activeTab === 'courses' ? 'default' : 'ghost'}
            onClick={() => setActiveTab('courses')}
            className="flex-1"
          >
            <BookOpen className="h-4 w-4 mr-2" />
            Course Assignment
          </Button>
        </div>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Users</p>
              <p className="text-2xl font-bold">{stats.total}</p>
            </div>
            <Users className="h-8 w-8 text-muted-foreground" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Admins</p>
              <p className="text-2xl font-bold text-yellow-600">{stats.admins}</p>
            </div>
            <Crown className="h-8 w-8 text-yellow-500" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Professionals</p>
              <p className="text-2xl font-bold text-blue-600">{stats.professionals}</p>
            </div>
            <Briefcase className="h-8 w-8 text-blue-500" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Clients</p>
              <p className="text-2xl font-bold text-gray-600">{stats.clients}</p>
            </div>
            <UserIcon className="h-8 w-8 text-gray-500" />
          </div>
        </Card>
      </div>

      {/* Tab Content */}
      {activeTab === 'users' && (
        <>
          {/* Filters */}
          <Card className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="search">Search Users</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="search"
                    type="text"
                    placeholder="Search by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="role-filter">Filter by Role</Label>
                <select
                  id="role-filter"
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value as any)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="all">All Roles</option>
                  <option value="admin">Administrators</option>
                  <option value="professional">Professionals</option>
                  <option value="client">Clients</option>
                </select>
              </div>
            </div>
          </Card>

          {/* Users List */}
          <Card className="p-6">
            <div className="space-y-3">
              <h2 className="text-xl font-semibold mb-4">
                Users ({filteredUsers.length})
              </h2>

              {filteredUsers.map((user) => (
                <div
                  key={user.id}
                  className="flex flex-col md:flex-row md:items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors gap-4"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      {getRoleIcon(user.role)}
                      <h3 className="font-semibold truncate">{user.displayName || 'Unknown'}</h3>
                      {user.uid === currentUser.uid && (
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">You</span>
                      )}
                      <span className={`text-xs px-2 py-1 rounded border ${getRoleColor(user.role)}`}>
                        {getRoleLabel(user.role)}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate mt-1">{user.email}</p>
                    <div className="flex gap-4 text-xs text-muted-foreground mt-2">
                      <span>Created: {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</span>
                      {user.updatedAt && (
                        <span>Updated: {new Date(user.updatedAt).toLocaleDateString()}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex gap-2">
                      <Label htmlFor={`role-${user.id}`} className="sr-only">Change role for {user.displayName}</Label>
                      <select
                        id={`role-${user.id}`}
                        value={user.role}
                        onChange={(e) => updateUserRole(user.id, e.target.value as any)}
                        disabled={updating === user.id || user.uid === currentUser.uid}
                        className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <option value="client">Client/User</option>
                        <option value="professional">Professional/Specialist</option>
                        <option value="admin">Administrator</option>
                      </select>
                    </div>
                    {updating === user.id && (
                      <div className="flex items-center px-3">
                        <div className="animate-spin h-4 w-4 border-2 border-primary border-t-transparent rounded-full"></div>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {filteredUsers.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  <Users className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No users found matching your filters</p>
                </div>
              )}
            </div>
          </Card>
        </>
      )}

      {activeTab === 'courses' && (
        <Card className="p-6">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Available Courses</h2>
              <p className="text-sm text-muted-foreground">
                Assign courses from the General Programs to clients
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  {/* Course Image */}
                  <div className={`h-32 ${course.color} relative`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20" />
                    <div className="absolute top-4 left-4">
                      <div className="h-10 w-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                        <BookOpen className="h-5 w-5 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Course Info */}
                  <div className="p-5 space-y-4">
                    <div>
                      <h3 className="mb-1 font-semibold">{course.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {course.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <UserIcon className="h-4 w-4" />
                      <span>Instructor: {course.instructor}</span>
                    </div>

                    {/* Assign Button */}
                    <Button
                      onClick={() => handleOpenAssignmentModal(course)}
                      className="w-full bg-sidebar-primary hover:bg-sidebar-primary/90"
                    >
                      <UserPlus className="h-4 w-4 mr-2" />
                      Assign to Clients
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </Card>
      )}

      {/* Info Card */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <div className="flex gap-3">
          <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-800">
            <p className="font-semibold mb-1">Role Management Tips:</p>
            <ul className="list-disc list-inside space-y-1">
              <li><strong>Admin:</strong> Full access to all features including user management</li>
              <li><strong>Professional:</strong> Access to professional tools and course materials</li>
              <li><strong>Client:</strong> Basic user access to courses and learning materials</li>
              <li>You cannot change your own role for security reasons</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Assignment Modal */}
      {assignmentModal.isOpen && (
        <AssignmentModal
          isOpen={assignmentModal.isOpen}
          onClose={handleCloseAssignmentModal}
          course={assignmentModal.course}
          currentUser={currentUser}
          onAssignmentComplete={handleAssignmentComplete}
        />
      )}
    </div>
  );
}
