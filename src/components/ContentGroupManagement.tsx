import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import {
  Folder,
  Plus,
  Edit2,
  Trash2,
  Search,
  RefreshCw,
  AlertCircle,
  Eye,
  EyeOff,
  Video,
  FileText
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

interface ContentGroup {
  id: string;
  name: string;
  description: string;
  contentIds: string[];
  isPublic: boolean;
  grantedUsers: string[];
  grantedRoles: string[];
  grantedUserGroups: string[];
  createdAt: any;
  updatedAt: any;
  createdBy: string;
}

interface Content {
  id: string;
  title: string;
  type: 'video' | 'article';
  isPublic: boolean;
}

interface ContentGroupManagementProps {
  currentUser: {
    uid: string;
    email: string;
    name: string;
  };
}

export function ContentGroupManagement({ currentUser }: ContentGroupManagementProps) {
  const [groups, setGroups] = useState<ContentGroup[]>([]);
  const [contents, setContents] = useState<Content[]>([]);
  const [filteredGroups, setFilteredGroups] = useState<ContentGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [visibilityFilter, setVisibilityFilter] = useState<'all' | 'public' | 'private'>('all');

  // Form state
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState<ContentGroup | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    contentIds: [] as string[],
    isPublic: true,
  });

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    filterGroups();
  }, [groups, searchTerm, visibilityFilter]);

  const loadData = async () => {
    try {
      setLoading(true);
      setError('');

      // Load content groups
      const groupsRef = collection(db, 'contentGroups');
      const groupsQuery = query(groupsRef, orderBy('createdAt', 'desc'));
      const groupsSnapshot = await getDocs(groupsQuery);
      const groupsList = groupsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as ContentGroup[];
      setGroups(groupsList);

      // Load all content for selection
      const contentsRef = collection(db, 'content');
      const contentsSnapshot = await getDocs(contentsRef);
      const contentsList = contentsSnapshot.docs.map(doc => ({
        id: doc.id,
        title: doc.data().title,
        type: doc.data().type,
        isPublic: doc.data().isPublic,
      })) as Content[];
      setContents(contentsList);

      console.log('Loaded groups:', groupsList.length, 'contents:', contentsList.length);
    } catch (error: any) {
      console.error('Error loading data:', error);
      setError('Failed to load data: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const filterGroups = () => {
    let filtered = [...groups];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(group =>
        group.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        group.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply visibility filter
    if (visibilityFilter !== 'all') {
      filtered = filtered.filter(group =>
        visibilityFilter === 'public' ? group.isPublic : !group.isPublic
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
        contentIds: formData.contentIds,
        isPublic: formData.isPublic,
        grantedUsers: [],
        grantedRoles: [],
        grantedUserGroups: [],
        updatedAt: Timestamp.now(),
        ...(editingGroup ? {} : {
          createdAt: Timestamp.now(),
          createdBy: currentUser.uid,
        }),
      };

      if (editingGroup) {
        // Update existing group
        const groupRef = doc(db, 'contentGroups', editingGroup.id);
        await updateDoc(groupRef, groupData);
        setSuccess('Content group updated successfully!');
      } else {
        // Create new group
        await addDoc(collection(db, 'contentGroups'), groupData);
        setSuccess('Content group created successfully!');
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

  const handleEdit = (group: ContentGroup) => {
    setEditingGroup(group);
    setFormData({
      name: group.name,
      description: group.description,
      contentIds: group.contentIds || [],
      isPublic: group.isPublic,
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (groupId: string) => {
    if (!confirm('Are you sure you want to delete this content group? This action cannot be undone.')) {
      return;
    }

    try {
      setError('');
      await deleteDoc(doc(db, 'contentGroups', groupId));
      setSuccess('Content group deleted successfully!');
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
      contentIds: [],
      isPublic: true,
    });
    setEditingGroup(null);
  };

  const handleDialogClose = () => {
    setIsDialogOpen(false);
    resetForm();
  };

  const toggleContentSelection = (contentId: string) => {
    setFormData(prev => ({
      ...prev,
      contentIds: prev.contentIds.includes(contentId)
        ? prev.contentIds.filter(id => id !== contentId)
        : [...prev.contentIds, contentId]
    }));
  };

  const getContentsByIds = (contentIds: string[]) => {
    return contents.filter(c => contentIds.includes(c.id));
  };

  const stats = {
    total: groups.length,
    public: groups.filter(g => g.isPublic).length,
    private: groups.filter(g => !g.isPublic).length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-3">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
          <p className="text-muted-foreground">Loading content groups...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Folder className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Content Groups</h1>
            <p className="text-muted-foreground">Organize content into collections</p>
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
                <DialogTitle>{editingGroup ? 'Edit Content Group' : 'Create New Content Group'}</DialogTitle>
                <DialogDescription>
                  {editingGroup ? 'Update the group details below.' : 'Create a new collection of related content.'}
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
                    placeholder="e.g., Beginner Resources, Advanced Topics"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Brief description of this content group"
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Select Content</Label>
                  <div className="border rounded-md p-4 max-h-[300px] overflow-y-auto space-y-2">
                    {contents.length === 0 ? (
                      <p className="text-sm text-muted-foreground text-center py-4">
                        No content available. Create content first to add them to groups.
                      </p>
                    ) : (
                      contents.map(content => (
                        <div key={content.id} className="flex items-center space-x-2 p-2 hover:bg-accent rounded">
                          <Checkbox
                            id={`content-${content.id}`}
                            checked={formData.contentIds.includes(content.id)}
                            onCheckedChange={() => toggleContentSelection(content.id)}
                          />
                          <label
                            htmlFor={`content-${content.id}`}
                            className="flex-1 flex items-center gap-2 cursor-pointer"
                          >
                            {content.type === 'video' ? (
                              <Video className="h-4 w-4 text-blue-500" />
                            ) : (
                              <FileText className="h-4 w-4 text-purple-500" />
                            )}
                            <span className="text-sm">{content.title}</span>
                            {content.isPublic ? (
                              <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded">Public</span>
                            ) : (
                              <span className="text-xs bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded">Private</span>
                            )}
                          </label>
                        </div>
                      ))
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Selected: {formData.contentIds.length} item(s)
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="isPublic"
                    checked={formData.isPublic}
                    onChange={(e) => setFormData({ ...formData, isPublic: e.target.checked })}
                    className="h-4 w-4"
                  />
                  <Label htmlFor="isPublic" className="cursor-pointer">
                    Make this group public (visible to everyone)
                  </Label>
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

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Groups</p>
              <p className="text-2xl font-bold">{stats.total}</p>
            </div>
            <Folder className="h-8 w-8 text-muted-foreground" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Public</p>
              <p className="text-2xl font-bold text-green-600">{stats.public}</p>
            </div>
            <Eye className="h-8 w-8 text-green-500" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Private</p>
              <p className="text-2xl font-bold text-orange-600">{stats.private}</p>
            </div>
            <EyeOff className="h-8 w-8 text-orange-500" />
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
          <div className="space-y-2">
            <Label htmlFor="visibility-filter">Filter by Visibility</Label>
            <select
              id="visibility-filter"
              value={visibilityFilter}
              onChange={(e) => setVisibilityFilter(e.target.value as any)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="all">All Groups</option>
              <option value="public">Public Only</option>
              <option value="private">Private Only</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Groups List */}
      <Card className="p-6">
        <div className="space-y-3">
          <h2 className="text-xl font-semibold mb-4">
            Content Groups ({filteredGroups.length})
          </h2>

          {filteredGroups.map((group) => {
            const groupContents = getContentsByIds(group.contentIds || []);
            return (
              <div
                key={group.id}
                className="flex flex-col p-4 border rounded-lg hover:bg-accent/50 transition-colors gap-3"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Folder className="h-5 w-5 text-primary" />
                      <h3 className="font-semibold">{group.name}</h3>
                      {group.isPublic ? (
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded border border-green-200">
                          <Eye className="h-3 w-3 inline mr-1" />
                          Public
                        </span>
                      ) : (
                        <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded border border-orange-200">
                          <EyeOff className="h-3 w-3 inline mr-1" />
                          Private
                        </span>
                      )}
                    </div>
                    {group.description && (
                      <p className="text-sm text-muted-foreground mt-1">{group.description}</p>
                    )}
                    <div className="flex gap-4 text-xs text-muted-foreground mt-2">
                      <span>{groupContents.length} content item(s)</span>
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

                {/* Show content items in group */}
                {groupContents.length > 0 && (
                  <div className="pl-7 space-y-1">
                    <p className="text-xs font-medium text-muted-foreground">Content Items:</p>
                    <div className="flex flex-wrap gap-2">
                      {groupContents.map(content => (
                        <span
                          key={content.id}
                          className="text-xs bg-secondary px-2 py-1 rounded flex items-center gap-1"
                        >
                          {content.type === 'video' ? (
                            <Video className="h-3 w-3" />
                          ) : (
                            <FileText className="h-3 w-3" />
                          )}
                          {content.title}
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
              <Folder className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No content groups found matching your filters</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
