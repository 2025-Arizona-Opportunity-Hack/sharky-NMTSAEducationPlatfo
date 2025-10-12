import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Video,
  FileText,
  Search,
  RefreshCw,
  AlertCircle,
  ExternalLink,
  Folder,
  Filter,
  BookOpen
} from 'lucide-react';
import { db } from '../firebaseConfig';
import {
  collection,
  getDocs,
  query,
  where,
  orderBy
} from 'firebase/firestore';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Badge } from './ui/badge';

interface Content {
  id: string;
  title: string;
  description: string;
  type: 'video' | 'article';
  url: string;
  tags: string[];
  categories: string[];
  isPublic: boolean;
  createdAt: any;
}

interface ContentGroup {
  id: string;
  name: string;
  description: string;
  contentIds: string[];
  isPublic: boolean;
}

interface ContentLibraryProps {
  currentUser: {
    uid: string;
    email: string;
    name: string;
  };
  userRole: string;
  userGroups?: string[];
}

export function ContentLibrary({ currentUser, userRole, userGroups = [] }: ContentLibraryProps) {
  const [contents, setContents] = useState<Content[]>([]);
  const [contentGroups, setContentGroups] = useState<ContentGroup[]>([]);
  const [filteredContents, setFilteredContents] = useState<Content[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'video' | 'article'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'all' | 'groups'>('all');

  const [allCategories, setAllCategories] = useState<string[]>([]);

  useEffect(() => {
    loadAccessibleContent();
  }, [currentUser.uid, userRole]);

  useEffect(() => {
    filterContents();
  }, [contents, searchTerm, typeFilter, categoryFilter]);

  const loadAccessibleContent = async () => {
    try {
      setLoading(true);
      setError('');

      const accessibleContents: Content[] = [];
      const accessibleGroups: ContentGroup[] = [];
      const categories = new Set<string>();

      // Load all content
      const contentsRef = collection(db, 'content');
      const contentsSnapshot = await getDocs(contentsRef);

      contentsSnapshot.docs.forEach(doc => {
        const data = doc.data();
        const content = { id: doc.id, ...data } as Content;

        // Check if user has access to this content
        const hasAccess =
          content.isPublic || // Public content
          data.grantedUsers?.includes(currentUser.uid) || // Directly granted to user
          data.grantedRoles?.includes(userRole) || // Granted to user's role
          userGroups.some(groupId => data.grantedUserGroups?.includes(groupId)); // Granted to user's group

        if (hasAccess) {
          accessibleContents.push(content);

          // Collect categories
          content.categories?.forEach(cat => categories.add(cat));
        }
      });

      // Load all content groups
      const groupsRef = collection(db, 'contentGroups');
      const groupsSnapshot = await getDocs(groupsRef);

      groupsSnapshot.docs.forEach(doc => {
        const data = doc.data();
        const group = { id: doc.id, ...data } as ContentGroup;

        // Check if user has access to this group
        const hasAccess =
          group.isPublic ||
          data.grantedUsers?.includes(currentUser.uid) ||
          data.grantedRoles?.includes(userRole) ||
          userGroups.some(groupId => data.grantedUserGroups?.includes(groupId));

        if (hasAccess) {
          accessibleGroups.push(group);
        }
      });

      setContents(accessibleContents);
      setContentGroups(accessibleGroups);
      setAllCategories(Array.from(categories));

      console.log('Loaded accessible content:', accessibleContents.length);
      console.log('Loaded accessible groups:', accessibleGroups.length);
    } catch (error: any) {
      console.error('Error loading content:', error);
      setError('Failed to load content: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const filterContents = () => {
    let filtered = [...contents];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(content =>
        content.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        content.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        content.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Apply type filter
    if (typeFilter !== 'all') {
      filtered = filtered.filter(content => content.type === typeFilter);
    }

    // Apply category filter
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(content =>
        content.categories?.includes(categoryFilter)
      );
    }

    setFilteredContents(filtered);
  };

  const getContentsByIds = (contentIds: string[]) => {
    return contents.filter(c => contentIds.includes(c.id));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-3">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
          <p className="text-muted-foreground">Loading your content library...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BookOpen className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">My Content Library</h1>
            <p className="text-muted-foreground">Access your personalized learning materials</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant={viewMode === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('all')}
          >
            All Content
          </Button>
          <Button
            variant={viewMode === 'groups' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('groups')}
          >
            By Groups
          </Button>
          <Button onClick={loadAccessibleContent} variant="outline" size="sm">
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
              <p className="text-sm text-muted-foreground">Total Items</p>
              <p className="text-2xl font-bold">{contents.length}</p>
            </div>
            <BookOpen className="h-8 w-8 text-muted-foreground" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Videos</p>
              <p className="text-2xl font-bold text-blue-600">
                {contents.filter(c => c.type === 'video').length}
              </p>
            </div>
            <Video className="h-8 w-8 text-blue-500" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Articles</p>
              <p className="text-2xl font-bold text-purple-600">
                {contents.filter(c => c.type === 'article').length}
              </p>
            </div>
            <FileText className="h-8 w-8 text-purple-500" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Collections</p>
              <p className="text-2xl font-bold text-green-600">{contentGroups.length}</p>
            </div>
            <Folder className="h-8 w-8 text-green-500" />
          </div>
        </Card>
      </div>

      {/* Filters */}
      {viewMode === 'all' && (
        <Card className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="search">Search Content</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  type="text"
                  placeholder="Search by title, description, or tags..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="type-filter">Content Type</Label>
              <Select value={typeFilter} onValueChange={(value: any) => setTypeFilter(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="video">Videos Only</SelectItem>
                  <SelectItem value="article">Articles Only</SelectItem>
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
      )}

      {/* Content Display */}
      {viewMode === 'all' ? (
        <Card className="p-6">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">
              All Content ({filteredContents.length})
            </h2>

            {filteredContents.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <BookOpen className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No content available yet</p>
                <p className="text-sm mt-2">Check back later for new materials</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredContents.map(content => (
                  <Card key={content.id} className="p-4 hover:shadow-lg transition-shadow">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0">
                        {content.type === 'video' ? (
                          <div className="p-2 bg-blue-100 rounded">
                            <Video className="h-6 w-6 text-blue-600" />
                          </div>
                        ) : (
                          <div className="p-2 bg-purple-100 rounded">
                            <FileText className="h-6 w-6 text-purple-600" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-lg mb-1 truncate">{content.title}</h3>
                        {content.description && (
                          <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                            {content.description}
                          </p>
                        )}
                        {content.tags && content.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-3">
                            {content.tags.slice(0, 3).map(tag => (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                            {content.tags.length > 3 && (
                              <Badge variant="secondary" className="text-xs">
                                +{content.tags.length - 3}
                              </Badge>
                            )}
                          </div>
                        )}
                        <Button
                          size="sm"
                          className="w-full"
                          onClick={() => window.open(content.url, '_blank')}
                        >
                          <ExternalLink className="h-4 w-4 mr-2" />
                          {content.type === 'video' ? 'Watch Video' : 'Read Article'}
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </Card>
      ) : (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">
            Content Collections ({contentGroups.length})
          </h2>

          {contentGroups.length === 0 ? (
            <Card className="p-12">
              <div className="text-center text-muted-foreground">
                <Folder className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No content collections available yet</p>
              </div>
            </Card>
          ) : (
            contentGroups.map(group => {
              const groupContents = getContentsByIds(group.contentIds || []);
              return (
                <Card key={group.id} className="p-6">
                  <div className="flex items-start gap-3 mb-4">
                    <Folder className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold">{group.name}</h3>
                      {group.description && (
                        <p className="text-sm text-muted-foreground mt-1">{group.description}</p>
                      )}
                      <p className="text-xs text-muted-foreground mt-2">
                        {groupContents.length} item(s) in this collection
                      </p>
                    </div>
                  </div>

                  {groupContents.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {groupContents.map(content => (
                        <Card key={content.id} className="p-4 hover:shadow-md transition-shadow">
                          <div className="flex items-start gap-3">
                            {content.type === 'video' ? (
                              <Video className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                            ) : (
                              <FileText className="h-5 w-5 text-purple-500 flex-shrink-0 mt-0.5" />
                            )}
                            <div className="flex-1 min-w-0">
                              <h4 className="font-medium text-sm mb-1 truncate">{content.title}</h4>
                              <Button
                                size="sm"
                                variant="outline"
                                className="w-full mt-2"
                                onClick={() => window.open(content.url, '_blank')}
                              >
                                <ExternalLink className="h-3 w-3 mr-1" />
                                View
                              </Button>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  )}
                </Card>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
