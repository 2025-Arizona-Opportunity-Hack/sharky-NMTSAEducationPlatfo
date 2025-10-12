import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Label } from './ui/label';
import {
  Shield,
  RefreshCw,
  AlertCircle,
  Video,
  FileText,
  Folder,
  Users,
  UserCheck,
  Briefcase,
  User,
  Check,
  X
} from 'lucide-react';
import { db } from '../firebaseConfig';
import {
  collection,
  getDocs,
  updateDoc,
  doc,
  query
} from 'firebase/firestore';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface Content {
  id: string;
  title: string;
  type: 'video' | 'article';
  isPublic: boolean;
  grantedUsers: string[];
  grantedRoles: string[];
  grantedUserGroups: string[];
}

interface ContentGroup {
  id: string;
  name: string;
  isPublic: boolean;
  grantedUsers: string[];
  grantedRoles: string[];
  grantedUserGroups: string[];
}

interface User {
  id: string;
  displayName: string;
  email: string;
  role: string;
}

interface UserGroup {
  id: string;
  name: string;
}

interface AccessControlPanelProps {
  currentUser: {
    uid: string;
    email: string;
    name: string;
  };
}

export function AccessControlPanel({ currentUser }: AccessControlPanelProps) {
  const [contents, setContents] = useState<Content[]>([]);
  const [contentGroups, setContentGroups] = useState<ContentGroup[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [userGroups, setUserGroups] = useState<UserGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Selected item for access control
  const [selectedContentId, setSelectedContentId] = useState<string>('');
  const [selectedContentGroupId, setSelectedContentGroupId] = useState<string>('');

  // Access control selections
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [selectedUserGroups, setSelectedUserGroups] = useState<string[]>([]);

  const roles = ['admin', 'professional', 'client'];

  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    try {
      setLoading(true);
      setError('');

      // Load all content
      const contentsRef = collection(db, 'content');
      const contentsSnapshot = await getDocs(contentsRef);
      const contentsList = contentsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Content[];
      setContents(contentsList);

      // Load all content groups
      const groupsRef = collection(db, 'contentGroups');
      const groupsSnapshot = await getDocs(groupsRef);
      const groupsList = groupsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as ContentGroup[];
      setContentGroups(groupsList);

      // Load all users
      const usersRef = collection(db, 'users');
      const usersSnapshot = await getDocs(usersRef);
      const usersList = usersSnapshot.docs.map(doc => ({
        id: doc.id,
        displayName: doc.data().displayName || 'Unknown',
        email: doc.data().email,
        role: doc.data().role || 'client',
      })) as User[];
      setUsers(usersList);

      // Load all user groups
      const userGroupsRef = collection(db, 'userGroups');
      const userGroupsSnapshot = await getDocs(userGroupsRef);
      const userGroupsList = userGroupsSnapshot.docs.map(doc => ({
        id: doc.id,
        name: doc.data().name,
      })) as UserGroup[];
      setUserGroups(userGroupsList);

      console.log('Loaded all data for access control');
    } catch (error: any) {
      console.error('Error loading data:', error);
      setError('Failed to load data: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const loadContentAccess = (contentId: string) => {
    const content = contents.find(c => c.id === contentId);
    if (content) {
      setSelectedUsers(content.grantedUsers || []);
      setSelectedRoles(content.grantedRoles || []);
      setSelectedUserGroups(content.grantedUserGroups || []);
    }
  };

  const loadContentGroupAccess = (groupId: string) => {
    const group = contentGroups.find(g => g.id === groupId);
    if (group) {
      setSelectedUsers(group.grantedUsers || []);
      setSelectedRoles(group.grantedRoles || []);
      setSelectedUserGroups(group.grantedUserGroups || []);
    }
  };

  const handleContentSelection = (contentId: string) => {
    setSelectedContentId(contentId);
    setSelectedContentGroupId('');
    loadContentAccess(contentId);
  };

  const handleContentGroupSelection = (groupId: string) => {
    setSelectedContentGroupId(groupId);
    setSelectedContentId('');
    loadContentGroupAccess(groupId);
  };

  const toggleUserSelection = (userId: string) => {
    setSelectedUsers(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const toggleRoleSelection = (role: string) => {
    setSelectedRoles(prev =>
      prev.includes(role)
        ? prev.filter(r => r !== role)
        : [...prev, role]
    );
  };

  const toggleUserGroupSelection = (groupId: string) => {
    setSelectedUserGroups(prev =>
      prev.includes(groupId)
        ? prev.filter(id => id !== groupId)
        : [...prev, groupId]
    );
  };

  const handleSaveAccess = async () => {
    setError('');
    setSuccess('');

    try {
      if (selectedContentId) {
        // Update content access
        const contentRef = doc(db, 'content', selectedContentId);
        await updateDoc(contentRef, {
          grantedUsers: selectedUsers,
          grantedRoles: selectedRoles,
          grantedUserGroups: selectedUserGroups,
          updatedAt: new Date()
        });
        setSuccess('Content access updated successfully!');
        await loadAllData();
      } else if (selectedContentGroupId) {
        // Update content group access
        const groupRef = doc(db, 'contentGroups', selectedContentGroupId);
        await updateDoc(groupRef, {
          grantedUsers: selectedUsers,
          grantedRoles: selectedRoles,
          grantedUserGroups: selectedUserGroups,
          updatedAt: new Date()
        });
        setSuccess('Content group access updated successfully!');
        await loadAllData();
      } else {
        setError('Please select content or a content group first');
        return;
      }

      setTimeout(() => setSuccess(''), 3000);
    } catch (error: any) {
      console.error('Error updating access:', error);
      setError('Failed to update access: ' + error.message);
    }
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'professional':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin':
        return <Shield className="h-4 w-4" />;
      case 'professional':
        return <Briefcase className="h-4 w-4" />;
      default:
        return <User className="h-4 w-4" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-3">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
          <p className="text-muted-foreground">Loading access control panel...</p>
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
            <h1 className="text-3xl font-bold">Access Control</h1>
            <p className="text-muted-foreground">Manage content access permissions</p>
          </div>
        </div>
        <Button onClick={loadAllData} variant="outline" size="sm">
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Selection */}
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">1. Select Content or Group</h2>

            <Tabs defaultValue="content" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="content">Individual Content</TabsTrigger>
                <TabsTrigger value="group">Content Groups</TabsTrigger>
              </TabsList>

              <TabsContent value="content" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label>Select Content Item</Label>
                  <Select value={selectedContentId} onValueChange={handleContentSelection}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose content..." />
                    </SelectTrigger>
                    <SelectContent>
                      {contents.map(content => (
                        <SelectItem key={content.id} value={content.id}>
                          <div className="flex items-center gap-2">
                            {content.type === 'video' ? (
                              <Video className="h-4 w-4" />
                            ) : (
                              <FileText className="h-4 w-4" />
                            )}
                            {content.title}
                            {content.isPublic && (
                              <span className="text-xs text-green-600">(Public)</span>
                            )}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedContentId && (
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded text-sm">
                    <p className="font-medium text-blue-900">
                      Selected: {contents.find(c => c.id === selectedContentId)?.title}
                    </p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="group" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label>Select Content Group</Label>
                  <Select value={selectedContentGroupId} onValueChange={handleContentGroupSelection}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose content group..." />
                    </SelectTrigger>
                    <SelectContent>
                      {contentGroups.map(group => (
                        <SelectItem key={group.id} value={group.id}>
                          <div className="flex items-center gap-2">
                            <Folder className="h-4 w-4" />
                            {group.name}
                            {group.isPublic && (
                              <span className="text-xs text-green-600">(Public)</span>
                            )}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedContentGroupId && (
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded text-sm">
                    <p className="font-medium text-blue-900">
                      Selected: {contentGroups.find(g => g.id === selectedContentGroupId)?.name}
                    </p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </Card>
        </div>

        {/* Right Column: Access Control */}
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">2. Grant Access To</h2>

            {!selectedContentId && !selectedContentGroupId ? (
              <div className="text-center py-12 text-muted-foreground">
                <Shield className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>Select content or a content group to manage access</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Individual Users */}
                <div className="space-y-3">
                  <Label className="text-base font-semibold">Individual Users</Label>
                  <div className="border rounded-md p-3 max-h-[200px] overflow-y-auto space-y-2">
                    {users.map(user => (
                      <div key={user.id} className="flex items-center space-x-2 p-2 hover:bg-accent rounded">
                        <Checkbox
                          id={`user-access-${user.id}`}
                          checked={selectedUsers.includes(user.id)}
                          onCheckedChange={() => toggleUserSelection(user.id)}
                        />
                        <label
                          htmlFor={`user-access-${user.id}`}
                          className="flex-1 flex items-center gap-2 cursor-pointer text-sm"
                        >
                          <UserCheck className="h-4 w-4" />
                          <span>{user.displayName}</span>
                          <span className="text-xs text-muted-foreground">({user.email})</span>
                        </label>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {selectedUsers.length} user(s) selected
                  </p>
                </div>

                {/* Roles */}
                <div className="space-y-3">
                  <Label className="text-base font-semibold">User Roles</Label>
                  <div className="space-y-2">
                    {roles.map(role => (
                      <div key={role} className="flex items-center space-x-2 p-2 hover:bg-accent rounded">
                        <Checkbox
                          id={`role-access-${role}`}
                          checked={selectedRoles.includes(role)}
                          onCheckedChange={() => toggleRoleSelection(role)}
                        />
                        <label
                          htmlFor={`role-access-${role}`}
                          className="flex-1 flex items-center gap-2 cursor-pointer"
                        >
                          {getRoleIcon(role)}
                          <span className={`px-2 py-1 rounded text-sm border ${getRoleBadgeColor(role)}`}>
                            {role.charAt(0).toUpperCase() + role.slice(1)}
                          </span>
                        </label>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {selectedRoles.length} role(s) selected
                  </p>
                </div>

                {/* User Groups */}
                <div className="space-y-3">
                  <Label className="text-base font-semibold">User Groups</Label>
                  <div className="border rounded-md p-3 max-h-[150px] overflow-y-auto space-y-2">
                    {userGroups.length === 0 ? (
                      <p className="text-sm text-muted-foreground text-center py-2">
                        No user groups available
                      </p>
                    ) : (
                      userGroups.map(group => (
                        <div key={group.id} className="flex items-center space-x-2 p-2 hover:bg-accent rounded">
                          <Checkbox
                            id={`group-access-${group.id}`}
                            checked={selectedUserGroups.includes(group.id)}
                            onCheckedChange={() => toggleUserGroupSelection(group.id)}
                          />
                          <label
                            htmlFor={`group-access-${group.id}`}
                            className="flex-1 flex items-center gap-2 cursor-pointer text-sm"
                          >
                            <Users className="h-4 w-4" />
                            {group.name}
                          </label>
                        </div>
                      ))
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {selectedUserGroups.length} group(s) selected
                  </p>
                </div>

                {/* Save Button */}
                <Button onClick={handleSaveAccess} className="w-full">
                  <Check className="h-4 w-4 mr-2" />
                  Save Access Permissions
                </Button>
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* Info Card */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <div className="flex gap-3">
          <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-800">
            <p className="font-semibold mb-1">Access Control Tips:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Public content is visible to everyone, including non-logged-in users</li>
              <li>Private content is only visible to users/roles/groups you explicitly grant access to</li>
              <li>Granting access to a role (e.g., "professional") gives access to all users with that role</li>
              <li>User groups allow you to manage access for multiple users at once</li>
              <li>Access granted at the content group level applies to all content within that group</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
