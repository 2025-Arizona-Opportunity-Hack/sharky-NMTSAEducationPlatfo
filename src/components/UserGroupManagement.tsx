import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import {
  Users,
  Plus,
  Edit2,
  Trash2,
  Search,
  RefreshCw,
  AlertCircle,
  UserCheck
} from 'lucide-react';
import { db } from '../firebaseConfig';
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  Timestamp
} from 'firebase/firestore';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from './ui/dialog';
import { Checkbox } from './ui/checkbox';

interface UserGroup {
  id: string;
  name: string;
  description: string;
  userIds: string[];
  createdAt: any;
  updatedAt: any;
  createdBy: string;
}

interface User {
  id: string;
  displayName: string;
  email: string;
  role: string;
}

interface UserGroupManagementProps {
  currentUser: {
    uid: string;
    email: string;
    name: string;
  };
}

export function UserGroupManagement({ currentUser }: UserGroupManagementProps) {
  const [userGroups, setUserGroups] = useState<UserGroup[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [filteredGroups, setFilteredGroups] = useState<UserGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Form state
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState<UserGroup | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    userIds: [] as string[],
  });

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    filterGroups();
  }, [userGroups, searchTerm]);

  const loadData = async () => {
    try {
      setLoading(true);
      setError('');

      // Load user groups
      const groupsRef = collection(db, 'userGroups');
      const groupsQuery = query(groupsRef, orderBy('createdAt', 'desc'));
      const groupsSnapshot = await getDocs(groupsQuery);
      const groupsList = groupsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as UserGroup[];
      setUserGroups(groupsList);

      // Load all users for selection
      const usersRef = collection(db, 'users');
      const usersSnapshot = await getDocs(usersRef);
      const usersList = usersSnapshot.docs.map(doc => ({
        id: doc.id,
        displayName: doc.data().displayName || 'Unknown',
        email: doc.data().email,
        role: doc.data().role || 'client',
      })) as User[];
      setUsers(usersList);

      console.log('Loaded user groups:', groupsList.length, 'users:', usersList.length);
    } catch (error: any) {
      console.error('Error loading data:', error);
      setError('Failed to load data: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const filterGroups = () => {
    let filtered = [...userGroups];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(group =>
        group.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        group.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredGroups(filtered);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const groupData = {
        name: formData.name,
        description: formData.description,
        userIds: formData.userIds,
        updatedAt: Timestamp.now(),
        ...(editingGroup ? {} : {
          createdAt: Timestamp.now(),
          createdBy: currentUser.uid,
        }),
      };

      if (editingGroup) {
        // Update existing group
        const groupRef = doc(db, 'userGroups', editingGroup.id);
        await updateDoc(groupRef, groupData);

        // Update all users in this group to include the group ID in their profile
        await updateUserProfiles(formData.userIds, editingGroup.id);

        setSuccess('User group updated successfully!');
      } else {
        // Create new group
        const docRef = await addDoc(collection(db, 'userGroups'), groupData);

        // Update all users in this group to include the group ID in their profile
        await updateUserProfiles(formData.userIds, docRef.id);

        setSuccess('User group created successfully!');
      }

      // Reset form and reload
      setIsDialogOpen(false);
      setEditingGroup(null);
      resetForm();
      await loadData();

      setTimeout(() => setSuccess(''), 3000);
    } catch (error: any) {
      console.error('Error saving group:', error);
      setError('Failed to save group: ' + error.message);
    }
  };

  const updateUserProfiles = async (userIds: string[], groupId: string) => {
    try {
      // Update each user to include this group in their userGroups array
      const updatePromises = userIds.map(async (userId) => {
        const userRef = doc(db, 'users', userId);
        const userDoc = await getDocs(query(collection(db, 'users')));
        const userData = userDoc.docs.find(d => d.id === userId)?.data();
        const currentGroups = userData?.userGroups || [];

        if (!currentGroups.includes(groupId)) {
          await updateDoc(userRef, {
            userGroups: [...currentGroups, groupId],
            updatedAt: new Date().toISOString()
          });
        }
      });

      await Promise.all(updatePromises);
    } catch (error) {
      console.error('Error updating user profiles:', error);
      // Non-critical error, don't throw
    }
  };

  const handleEdit = (group: UserGroup) => {
    setEditingGroup(group);
    setFormData({
      name: group.name,
      description: group.description,
      userIds: group.userIds || [],
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (groupId: string) => {
    if (!confirm('Are you sure you want to delete this user group? This action cannot be undone.')) {
      return;
    }

    try {
      setError('');
      await deleteDoc(doc(db, 'userGroups', groupId));
      setSuccess('User group deleted successfully!');
      await loadData();
      setTimeout(() => setSuccess(''), 3000);
    } catch (error: any) {
      console.error('Error deleting group:', error);
      setError('Failed to delete group: ' + error.message);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      userIds: [],
    });
    setEditingGroup(null);
  };

  const handleDialogClose = () => {
    setIsDialogOpen(false);
    resetForm();
  };

  const toggleUserSelection = (userId: string) => {
    setFormData(prev => ({
      ...prev,
      userIds: prev.userIds.includes(userId)
        ? prev.userIds.filter(id => id !== userId)
        : [...prev.userIds, userId]
    }));
  };

  const getUsersByIds = (userIds: string[]) => {
    return users.filter(u => userIds.includes(u.id));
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

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-3">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
          <p className="text-muted-foreground">Loading user groups...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Users className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">User Groups</h1>
            <p className="text-muted-foreground">Create and manage user groups</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button onClick={loadData} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => { resetForm(); setIsDialogOpen(true); }}>
                <Plus className="h-4 w-4 mr-2" />
                Create Group
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingGroup ? 'Edit User Group' : 'Create New User Group'}</DialogTitle>
                <DialogDescription>
                  {editingGroup ? 'Update the group details below.' : 'Create a new group to organize users (e.g., parents, professionals, patients).'}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Group Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="e.g., Parents, Professionals, Patients"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Brief description of this user group"
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Select Users</Label>
                  <div className="border rounded-md p-4 max-h-[300px] overflow-y-auto space-y-2">
                    {users.length === 0 ? (
                      <p className="text-sm text-muted-foreground text-center py-4">
                        No users available.
                      </p>
                    ) : (
                      users.map(user => (
                        <div key={user.id} className="flex items-center space-x-2 p-2 hover:bg-accent rounded">
                          <Checkbox
                            id={`user-${user.id}`}
                            checked={formData.userIds.includes(user.id)}
                            onCheckedChange={() => toggleUserSelection(user.id)}
                          />
                          <label
                            htmlFor={`user-${user.id}`}
                            className="flex-1 flex items-center gap-2 cursor-pointer"
                          >
                            <UserCheck className="h-4 w-4 text-muted-foreground" />
                            <div className="flex-1">
                              <span className="text-sm font-medium">{user.displayName}</span>
                              <span className="text-xs text-muted-foreground ml-2">({user.email})</span>
                            </div>
                            <span className={`text-xs px-2 py-0.5 rounded border ${getRoleBadgeColor(user.role)}`}>
                              {user.role}
                            </span>
                          </label>
                        </div>
                      ))
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Selected: {formData.userIds.length} user(s)
                  </p>
                </div>

                <DialogFooter>
                  <Button type="button" variant="outline" onClick={handleDialogClose}>
                    Cancel
                  </Button>
                  <Button type="submit">
                    {editingGroup ? 'Update Group' : 'Create Group'}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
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

      {/* Stats Card */}
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Total User Groups</p>
            <p className="text-2xl font-bold">{userGroups.length}</p>
          </div>
          <Users className="h-8 w-8 text-muted-foreground" />
        </div>
      </Card>

      {/* Search */}
      <Card className="p-4">
        <div className="space-y-2">
          <Label htmlFor="search">Search Groups</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="search"
              type="text"
              placeholder="Search by name or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </Card>

      {/* Groups List */}
      <Card className="p-6">
        <div className="space-y-3">
          <h2 className="text-xl font-semibold mb-4">
            User Groups ({filteredGroups.length})
          </h2>

          {filteredGroups.map((group) => {
            const groupUsers = getUsersByIds(group.userIds || []);
            return (
              <div
                key={group.id}
                className="flex flex-col p-4 border rounded-lg hover:bg-accent/50 transition-colors gap-3"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Users className="h-5 w-5 text-primary" />
                      <h3 className="font-semibold">{group.name}</h3>
                    </div>
                    {group.description && (
                      <p className="text-sm text-muted-foreground mt-1">{group.description}</p>
                    )}
                    <div className="flex gap-4 text-xs text-muted-foreground mt-2">
                      <span>{groupUsers.length} member(s)</span>
                      {group.createdAt && (
                        <span>Created: {new Date(group.createdAt.toDate()).toLocaleDateString()}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(group)}
                    >
                      <Edit2 className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(group.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>

                {/* Show users in group */}
                {groupUsers.length > 0 && (
                  <div className="pl-7 space-y-1">
                    <p className="text-xs font-medium text-muted-foreground">Members:</p>
                    <div className="flex flex-wrap gap-2">
                      {groupUsers.map(user => (
                        <span
                          key={user.id}
                          className="text-xs bg-secondary px-2 py-1 rounded flex items-center gap-1"
                        >
                          <UserCheck className="h-3 w-3" />
                          {user.displayName}
                          <span className={`ml-1 px-1 rounded text-[10px] ${getRoleBadgeColor(user.role)}`}>
                            {user.role}
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {filteredGroups.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <Users className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No user groups found matching your filters</p>
            </div>
          )}
        </div>
      </Card>

      {/* Info Card */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <div className="flex gap-3">
          <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-800">
            <p className="font-semibold mb-1">User Groups Usage:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Organize users into meaningful categories (e.g., parents, professionals, patients)</li>
              <li>Assign content access to entire groups at once instead of individual users</li>
              <li>Easily manage permissions for groups of users with similar needs</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
