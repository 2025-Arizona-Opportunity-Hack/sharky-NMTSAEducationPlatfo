import React, { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Upload, 
  FileText, 
  Video, 
  Download, 
  Search, 
  RefreshCw, 
  AlertCircle,
  BookOpen,
  Filter,
  Edit,
  Save,
  X,
  Users,
  Trash2
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Badge } from './ui/badge';
import { getResources, updateResource, deleteResource, auth, getUserProfile } from '../firebaseConfig';

export default function AdminResourceView({ onNavigateToUpload }) {
  const [resources, setResources] = useState([]);
  const [filteredResources, setFilteredResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [userRole, setUserRole] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [allCategories, setAllCategories] = useState([]);
  const [updatingResource, setUpdatingResource] = useState(null);
  const [editingRoles, setEditingRoles] = useState({});
  const [tempRoles, setTempRoles] = useState({});

  // Load data whenever the component mounts or becomes visible
  useEffect(() => {
    const loadData = async () => {
      await loadUserRole();
      await loadResources();
    };
    loadData();
  }, []);

  // Add a refresh effect when the component becomes visible again
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        loadResources();
      }
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  useEffect(() => {
    filterResources();
  }, [resources, searchTerm, typeFilter, categoryFilter]);

  const loadUserRole = async () => {
    if (auth.currentUser) {
      try {
        const profile = await getUserProfile(auth.currentUser.uid);
        setUserRole(profile?.role || 'client');
      } catch (err) {
        console.warn('Could not load user role:', err);
      }
    }
  };

  const loadResources = async () => {
    try {
      setLoading(true);
      setError(''); // Clear any previous errors
      const fetchedResources = await getResources();
      
      // Extract unique categories from resources
      const categories = new Set();
      fetchedResources.forEach(resource => {
        if (resource.sharedWith?.roles) {
          resource.sharedWith.roles.forEach(role => categories.add(role));
        }
        // Add file type as a category
        if (resource.type) {
          if (resource.type.startsWith('video/')) {
            categories.add('Video');
          } else if (resource.type === 'application/pdf') {
            categories.add('PDF');
          }
        }
      });
      
      setResources(fetchedResources);
      setAllCategories(Array.from(categories));
    } catch (err) {
      console.error('Error loading resources:', err);
      setError((err as Error).message || 'Failed to load resources');
    } finally {
      setLoading(false);
    }
  };

  const filterResources = () => {
    let filtered = resources.filter(canAccessResource);

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(resource =>
        resource.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        resource.sharedWith?.roles?.some(role => 
          role.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    // Apply type filter
    if (typeFilter !== 'all') {
      if (typeFilter === 'video') {
        filtered = filtered.filter(resource => resource.type.startsWith('video/'));
      } else if (typeFilter === 'pdf') {
        filtered = filtered.filter(resource => resource.type === 'application/pdf');
      }
    }

    // Apply category filter
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(resource => {
        if (categoryFilter === 'Video') {
          return resource.type.startsWith('video/');
        } else if (categoryFilter === 'PDF') {
          return resource.type === 'application/pdf';
        } else {
          return resource.sharedWith?.roles?.includes(categoryFilter);
        }
      });
    }

    setFilteredResources(filtered);
  };

  const filterResourcesByType = (type) => {
    if (type === 'video') {
      return filteredResources.filter(resource => resource.type.startsWith('video/'));
    }
    if (type === 'pdf') {
      return filteredResources.filter(resource => resource.type === 'application/pdf');
    }
    return filteredResources;
  };

  const canAccessResource = (resource) => {
    // Admins can see all resources
    if (userRole === 'admin') return true;
    
    if (!resource.sharedWith) return false;
    
    if (resource.sharedWith.roles && resource.sharedWith.roles.includes(userRole)) {
      return true;
    }
    
    if (resource.sharedWith.users && auth.currentUser && 
        resource.sharedWith.users.includes(auth.currentUser.uid)) {
      return true;
    }
    
    return false;
  };

  const handleTogglePaid = async (resourceId, currentIsPaid) => {
    if (userRole !== 'admin') {
      setError('Only admins can modify resource pricing');
      return;
    }

    try {
      setUpdatingResource(resourceId);
      await updateResource(resourceId, { isPaid: !currentIsPaid });
      
      // Update local state
      setResources(resources.map(resource => 
        resource.id === resourceId 
          ? { ...resource, isPaid: !currentIsPaid }
          : resource
      ));
      
      // Show success message briefly
      setError('');
      console.log(`Resource ${resourceId} updated to ${!currentIsPaid ? 'paid' : 'free'}`);
    } catch (err) {
      setError((err as Error).message || 'Failed to update resource');
    } finally {
      setUpdatingResource(null);
    }
  };

  // Available roles for sharing
  const availableRoles = ['student', 'teacher', 'professional', 'client'];

  const handleEditRoles = (resourceId, currentRoles) => {
    setEditingRoles({ ...editingRoles, [resourceId]: true });
    setTempRoles({ ...tempRoles, [resourceId]: currentRoles || [] });
  };

  const handleCancelEditRoles = (resourceId) => {
    setEditingRoles({ ...editingRoles, [resourceId]: false });
    setTempRoles({ ...tempRoles, [resourceId]: [] });
  };

  const handleRoleToggle = (resourceId, role) => {
    const currentRoles = tempRoles[resourceId] || [];
    const newRoles = currentRoles.includes(role)
      ? currentRoles.filter(r => r !== role)
      : [...currentRoles, role];
    
    setTempRoles({ ...tempRoles, [resourceId]: newRoles });
  };

  const handleSaveRoles = async (resourceId) => {
    try {
      setUpdatingResource(resourceId);
      const newRoles = tempRoles[resourceId] || [];
      
      await updateResource(resourceId, { 
        sharedWith: { roles: newRoles }
      });
      
      // Update local state
      setResources(resources.map(resource =>
        resource.id === resourceId
          ? { ...resource, sharedWith: { ...resource.sharedWith, roles: newRoles } }
          : resource
      ));
      
      // Exit edit mode
      setEditingRoles({ ...editingRoles, [resourceId]: false });
      setTempRoles({ ...tempRoles, [resourceId]: [] });
      
      console.log(`Resource ${resourceId} roles updated`);
    } catch (err) {
      setError((err as Error).message || 'Failed to update resource roles');
    } finally {
      setUpdatingResource(null);
    }
  };

  const handleDeleteResource = async (resourceId, resourceUrl, resourceName) => {
    if (!confirm(`Are you sure you want to delete "${resourceName}"? This action cannot be undone.`)) {
      return;
    }

    try {
      setUpdatingResource(resourceId);
      
      await deleteResource(resourceId, resourceUrl);
      
      // Remove from local state
      setResources(resources.filter(resource => resource.id !== resourceId));
      
      console.log(`Resource ${resourceId} deleted successfully`);
    } catch (err) {
      setError((err as Error).message || 'Failed to delete resource');
    } finally {
      setUpdatingResource(null);
    }
  };

  const ResourceCard = ({ resource }) => {
    const isVideo = resource.type.startsWith('video/');
    
    return (
      <Card className="p-4 hover:shadow-lg transition-shadow">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0">
            {isVideo ? (
              <div className="p-2 bg-blue-100 rounded">
                <Video className="h-6 w-6 text-blue-600" />
              </div>
            ) : (
              <div className="p-2 bg-red-100 rounded">
                <FileText className="h-6 w-6 text-red-600" />
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg mb-1 truncate">{resource.name}</h3>
            <p className="text-sm text-muted-foreground mb-2">
              Uploaded {resource.uploadedAt?.toDate?.()?.toLocaleDateString() || 'Unknown date'}
            </p>
            
            {/* Badges for sharing info */}
            <div className="flex flex-wrap gap-1 mb-3">
              {/* Role badges with editing capability for admins and teachers */}
              {editingRoles[resource.id] ? (
                <div className="w-full border rounded p-2 bg-gray-50">
                  <div className="text-xs font-medium mb-2">Select roles:</div>
                  <div className="flex flex-wrap gap-1">
                    {availableRoles.map(role => (
                      <Button
                        key={role}
                        size="sm"
                        variant={tempRoles[resource.id]?.includes(role) ? "default" : "outline"}
                        className="text-xs h-6"
                        onClick={() => handleRoleToggle(resource.id, role)}
                      >
                        {role}
                      </Button>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  {/* Show role badges only to admin and teacher */}
                  {(userRole === 'admin' || userRole === 'teacher') && resource.sharedWith?.roles?.map(role => (
                    <Badge key={role} variant="secondary" className="text-xs">
                      {role}
                    </Badge>
                  ))}
                  {(userRole === 'admin' || userRole === 'teacher') && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-5 px-2 text-xs"
                      onClick={() => handleEditRoles(resource.id, resource.sharedWith?.roles)}
                    >
                      <Edit className="h-3 w-3 mr-1" />
                      Edit Roles
                    </Button>
                  )}
                </>
              )}
              
              {resource.sharedWith?.users && resource.sharedWith.users.length > 0 && (
                <Badge variant="outline" className="text-xs">
                  {resource.sharedWith.users.length} users
                </Badge>
              )}
              <Badge variant={isVideo ? "default" : "destructive"} className="text-xs">
                {isVideo ? "Video" : "PDF"}
              </Badge>
              <Badge 
                variant={resource.isPaid ? "destructive" : "secondary"} 
                className="text-xs"
              >
                {resource.isPaid ? "Paid" : "Free"}
              </Badge>
            </div>
            
            <div className="space-y-2">
              <Button
                size="sm"
                className="w-full"
                onClick={() => window.open(resource.url, '_blank')}
              >
                <Download className="h-4 w-4 mr-2" />
                {isVideo ? 'Watch Video' : 'Download PDF'}
              </Button>
              
              {/* Role editing for admin and teacher */}
              {(userRole === 'admin' || userRole === 'teacher') && editingRoles[resource.id] && (
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    className="flex-1"
                    onClick={() => handleSaveRoles(resource.id)}
                    disabled={updatingResource === resource.id}
                  >
                    <Save className="h-4 w-4 mr-2" />
                    {updatingResource === resource.id ? 'Saving...' : 'Save Roles'}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1"
                    onClick={() => handleCancelEditRoles(resource.id)}
                    disabled={updatingResource === resource.id}
                  >
                    <X className="h-4 w-4 mr-2" />
                    Cancel
                  </Button>
                </div>
              )}

              {/* Admin-only controls */}
              {userRole === 'admin' && !editingRoles[resource.id] && (
                <div className="space-y-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full"
                    onClick={() => handleTogglePaid(resource.id, resource.isPaid)}
                    disabled={updatingResource === resource.id}
                  >
                    {updatingResource === resource.id ? (
                      'Updating...'
                    ) : (
                      `Mark as ${resource.isPaid ? 'Free' : 'Paid'}`
                    )}
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    className="w-full"
                    onClick={() => handleDeleteResource(resource.id, resource.url, resource.name)}
                    disabled={updatingResource === resource.id}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    {updatingResource === resource.id ? 'Deleting...' : 'Delete Resource'}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {isVideo && (
          <div className="mt-3">
            <video controls className="w-full max-h-64 rounded">
              <source src={resource.url} type={resource.type} />
              Your browser does not support the video tag.
            </video>
          </div>
        )}
      </Card>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse">Loading resources...</div>
      </div>
    );
  }

  const videoResources = filterResourcesByType('video').filter(canAccessResource);
  const pdfResources = filterResourcesByType('pdf').filter(canAccessResource);

  return (
    <div className="container max-w-7xl mx-auto p-6 space-y-6">
      {/* Enhanced Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BookOpen className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Learning Resources</h1>
            <p className="text-muted-foreground">
              Access videos and documents shared with your role
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          {userRole === 'admin' && (
            <Button onClick={onNavigateToUpload}>
              <Upload className="h-4 w-4 mr-2" />
              Upload Resources
            </Button>
          )}
          <Button onClick={loadResources} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Alerts */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded flex items-start gap-2">
          <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Resources</p>
              <p className="text-2xl font-bold">{filteredResources.length}</p>
            </div>
            <BookOpen className="h-8 w-8 text-muted-foreground" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Videos</p>
              <p className="text-2xl font-bold text-blue-600">
                {filteredResources.filter(r => r.type.startsWith('video/')).length}
              </p>
            </div>
            <Video className="h-8 w-8 text-blue-500" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">PDFs</p>
              <p className="text-2xl font-bold text-red-600">
                {filteredResources.filter(r => r.type === 'application/pdf').length}
              </p>
            </div>
            <FileText className="h-8 w-8 text-red-500" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Free / Paid</p>
              <p className="text-2xl font-bold text-green-600">
                {filteredResources.filter(r => !r.isPaid).length} / {filteredResources.filter(r => r.isPaid).length}
              </p>
            </div>
            <Filter className="h-8 w-8 text-green-500" />
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="search">Search Resources</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="search"
                type="text"
                placeholder="Search by name or shared roles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="type-filter">Resource Type</Label>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="video">Videos Only</SelectItem>
                <SelectItem value="pdf">PDFs Only</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="category-filter">Category</Label>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {allCategories.map(cat => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Content Display */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">
            <BookOpen className="h-4 w-4 mr-2" />
            All Resources ({filteredResources.length})
          </TabsTrigger>
          <TabsTrigger value="videos">
            <Video className="h-4 w-4 mr-2" />
            Videos ({videoResources.length})
          </TabsTrigger>
          <TabsTrigger value="pdfs">
            <FileText className="h-4 w-4 mr-2" />
            PDFs ({pdfResources.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <Card className="p-6">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">
                All Resources ({filteredResources.length})
              </h2>

              {filteredResources.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <BookOpen className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No resources available</p>
                  <p className="text-sm mt-2">Try adjusting your filters or check back later</p>
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {filteredResources.map((resource, index) => (
                    <ResourceCard key={resource.id || index} resource={resource} />
                  ))}
                </div>
              )}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="videos" className="space-y-4">
          <Card className="p-6">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">
                Video Resources ({videoResources.length})
              </h2>

              {videoResources.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Video className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No videos available</p>
                  <p className="text-sm mt-2">Try adjusting your filters</p>
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {videoResources.map((resource, index) => (
                    <ResourceCard key={resource.id || index} resource={resource} />
                  ))}
                </div>
              )}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="pdfs" className="space-y-4">
          <Card className="p-6">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">
                PDF Resources ({pdfResources.length})
              </h2>

              {pdfResources.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <FileText className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No PDFs available</p>
                  <p className="text-sm mt-2">Try adjusting your filters</p>
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {pdfResources.map((resource, index) => (
                    <ResourceCard key={resource.id || index} resource={resource} />
                  ))}
                </div>
              )}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}