import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { FileUpload } from './FileUpload';
import {
  Video,
  FileText,
  Plus,
  Edit2,
  Trash2,
  Search,
  RefreshCw,
  AlertCircle,
  Eye,
  EyeOff,
  DollarSign,
  Download,
  Youtube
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
  Timestamp,
  where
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Checkbox } from './ui/checkbox';

interface Content {
  id: string;
  title: string;
  description: string;
  type: 'video' | 'article' | 'document';
  url: string;
  youtubeEmbedId?: string;
  tags: string[];
  categories: string[];
  isPublic: boolean;
  isPremium: boolean;
  isDownloadable: boolean;
  grantedUsers: string[];
  grantedRoles: string[];
  grantedUserGroups: string[];
  createdAt: any;
  updatedAt: any;
  createdBy: string;
}

interface ContentManagementProps {
  currentUser: {
    uid: string;
    email: string;
    name: string;
  };
  userRole: string;
}

export function ContentManagement({ currentUser, userRole }: ContentManagementProps) {
  const [contents, setContents] = useState<Content[]>([]);
  const [filteredContents, setFilteredContents] = useState<Content[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'video' | 'article' | 'document'>('all');
  const [visibilityFilter, setVisibilityFilter] = useState<'all' | 'public' | 'private'>('all');

  // Form state
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingContent, setEditingContent] = useState<Content | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'video' as 'video' | 'article' | 'document',
    url: '',
    youtubeEmbedId: '',
    tags: '',
    categories: '',
    isPublic: true,
    isPremium: false,
    isDownloadable: false,
  });

  const isAdmin = userRole === 'admin';

  useEffect(() => {
    loadContents();
  }, [currentUser.uid, userRole]);

  useEffect(() => {
    filterContents();
  }, [contents, searchTerm, typeFilter, visibilityFilter]);

  const loadContents = async () => {
    try {
      setLoading(true);
      setError('');
      const contentsRef = collection(db, 'content');

      // Simple query without orderBy - fetch all documents
      const snapshot = await getDocs(contentsRef);
      let contentsList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Content[];

      // Filter in client-side if not admin
      if (!isAdmin) {
        contentsList = contentsList.filter(content => content.createdBy === currentUser.uid);
      }

      // Sort by date in client-side (newest first)
      contentsList.sort((a, b) => {
        const aTime = a.createdAt?.toMillis?.() || 0;
        const bTime = b.createdAt?.toMillis?.() || 0;
        return bTime - aTime;
      });

      setContents(contentsList);
      console.log('✓ Loaded contents successfully:', contentsList.length);
    } catch (error: any) {
      console.error('Error loading contents:', error);
      setError('Failed to load contents. Please check your Firebase permissions: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const filterContents = () => {
    let filtered = [...contents];

    if (searchTerm) {
      filtered = filtered.filter(content =>
        content.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        content.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        content.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (typeFilter !== 'all') {
      filtered = filtered.filter(content => content.type === typeFilter);
    }

    if (visibilityFilter !== 'all') {
      filtered = filtered.filter(content =>
        visibilityFilter === 'public' ? content.isPublic : !content.isPublic
      );
    }

    setFilteredContents(filtered);
  };

  const extractYouTubeId = (url: string): string => {
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
    ];

    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    return '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const tagsArray = formData.tags.split(',').map(t => t.trim()).filter(Boolean);
      const categoriesArray = formData.categories.split(',').map(c => c.trim()).filter(Boolean);

      // Extract YouTube ID if it's a YouTube URL
      let youtubeId = formData.youtubeEmbedId;
      if (formData.type === 'video' && formData.url && !youtubeId) {
        youtubeId = extractYouTubeId(formData.url);
      }

      const contentData = {
        title: formData.title,
        description: formData.description,
        type: formData.type,
        url: formData.url,
        youtubeEmbedId: youtubeId || null,
        tags: tagsArray,
        categories: categoriesArray,
        isPublic: formData.isPublic,
        isPremium: formData.isPremium,
        isDownloadable: formData.isDownloadable,
        grantedUsers: editingContent?.grantedUsers || [],
        grantedRoles: editingContent?.grantedRoles || [],
        grantedUserGroups: editingContent?.grantedUserGroups || [],
        updatedAt: Timestamp.now(),
        ...(editingContent ? {} : {
          createdAt: Timestamp.now(),
          createdBy: currentUser.uid,
        }),
      };

      if (editingContent) {
        const contentRef = doc(db, 'content', editingContent.id);
        await updateDoc(contentRef, contentData);
        setSuccess('Content updated successfully!');
      } else {
        await addDoc(collection(db, 'content'), contentData);
        setSuccess('Content created successfully!');
      }

      setIsDialogOpen(false);
      setEditingContent(null);
      resetForm();
      await loadContents();

      setTimeout(() => setSuccess(''), 3000);
    } catch (error: any) {
      console.error('Error saving content:', error);
      setError('Failed to save content: ' + error.message);
    }
  };

  const handleEdit = (content: Content) => {
    setEditingContent(content);
    setFormData({
      title: content.title,
      description: content.description,
      type: content.type,
      url: content.url,
      youtubeEmbedId: content.youtubeEmbedId || '',
      tags: content.tags?.join(', ') || '',
      categories: content.categories?.join(', ') || '',
      isPublic: content.isPublic,
      isPremium: content.isPremium || false,
      isDownloadable: content.isDownloadable || false,
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (contentId: string) => {
    if (!confirm('Are you sure you want to delete this content? This action cannot be undone.')) {
      return;
    }

    try {
      setError('');
      await deleteDoc(doc(db, 'content', contentId));
      setSuccess('Content deleted successfully!');
      await loadContents();
      setTimeout(() => setSuccess(''), 3000);
    } catch (error: any) {
      console.error('Error deleting content:', error);
      setError('Failed to delete content: ' + error.message);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      type: 'video',
      url: '',
      youtubeEmbedId: '',
      tags: '',
      categories: '',
      isPublic: true,
      isPremium: false,
      isDownloadable: false,
    });
    setEditingContent(null);
  };

  const handleDialogClose = () => {
    setIsDialogOpen(false);
    resetForm();
  };

  const handleFileUpload = (url: string, fileName: string, fileType: string) => {
    setFormData(prev => ({
      ...prev,
      url: url,
      type: fileType.includes('video') ? 'video' : fileType.includes('pdf') || fileType.includes('document') ? 'document' : 'article'
    }));
  };

  const stats = {
    total: contents.length,
    videos: contents.filter(c => c.type === 'video').length,
    articles: contents.filter(c => c.type === 'article').length,
    documents: contents.filter(c => c.type === 'document').length,
    public: contents.filter(c => c.isPublic).length,
    private: contents.filter(c => !c.isPublic).length,
    premium: contents.filter(c => c.isPremium).length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-3">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
          <p className="text-muted-foreground">Loading content...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Video className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Content Management</h1>
            <p className="text-muted-foreground">Upload and manage videos, articles, and documents</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button onClick={loadContents} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => { resetForm(); setIsDialogOpen(true); }}>
                <Plus className="h-4 w-4 mr-2" />
                Add Content
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingContent ? 'Edit Content' : 'Add New Content'}</DialogTitle>
                <DialogDescription>
                  {editingContent ? 'Update the content details below.' : 'Add a new video, article, or document to the platform.'}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                    placeholder="Enter content title"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="type">Type *</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value: 'video' | 'article' | 'document') => setFormData({ ...formData, type: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="video">Video</SelectItem>
                      <SelectItem value="article">Article</SelectItem>
                      <SelectItem value="document">Document/PDF</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Upload File or Enter URL</Label>
                  <FileUpload
                    onUploadComplete={handleFileUpload}
                    accept={formData.type === 'video' ? 'video/*' : formData.type === 'document' ? '.pdf,.doc,.docx' : '*'}
                    folder={`content/${formData.type}s`}
                    maxSizeMB={500}
                    allowGoogleDrive={true}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="url">URL {formData.url && '(Uploaded)'}</Label>
                  <Input
                    id="url"
                    type="url"
                    value={formData.url}
                    onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                    placeholder="Or paste direct URL / YouTube link"
                  />
                  {formData.type === 'video' && (
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Youtube className="h-3 w-3" />
                      YouTube URLs will be automatically embedded
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Brief description of the content"
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="tags">Tags</Label>
                    <Input
                      id="tags"
                      value={formData.tags}
                      onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                      placeholder="tag1, tag2, tag3"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="categories">Categories</Label>
                    <Input
                      id="categories"
                      value={formData.categories}
                      onChange={(e) => setFormData({ ...formData, categories: e.target.value })}
                      placeholder="category1, category2"
                    />
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="isPublic"
                      checked={formData.isPublic}
                      onCheckedChange={(checked) => setFormData({ ...formData, isPublic: checked as boolean })}
                    />
                    <Label htmlFor="isPublic" className="cursor-pointer flex items-center gap-2">
                      <Eye className="h-4 w-4" />
                      Make this content public (visible to everyone)
                    </Label>
                  </div>

                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="isPremium"
                      checked={formData.isPremium}
                      onCheckedChange={(checked) => setFormData({ ...formData, isPremium: checked as boolean })}
                    />
                    <Label htmlFor="isPremium" className="cursor-pointer flex items-center gap-2">
                      <DollarSign className="h-4 w-4" />
                      Premium content (requires payment/subscription)
                    </Label>
                  </div>

                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="isDownloadable"
                      checked={formData.isDownloadable}
                      onCheckedChange={(checked) => setFormData({ ...formData, isDownloadable: checked as boolean })}
                    />
                    <Label htmlFor="isDownloadable" className="cursor-pointer flex items-center gap-2">
                      <Download className="h-4 w-4" />
                      Allow users to download this content
                    </Label>
                  </div>
                </div>

                <DialogFooter>
                  <Button type="button" variant="outline" onClick={handleDialogClose}>
                    Cancel
                  </Button>
                  <Button type="submit">
                    {editingContent ? 'Update Content' : 'Create Content'}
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
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        <Card className="p-4">
          <p className="text-xs text-muted-foreground">Total</p>
          <p className="text-2xl font-bold">{stats.total}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted-foreground">Videos</p>
          <p className="text-2xl font-bold text-blue-600">{stats.videos}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted-foreground">Articles</p>
          <p className="text-2xl font-bold text-purple-600">{stats.articles}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted-foreground">Docs</p>
          <p className="text-2xl font-bold text-orange-600">{stats.documents}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted-foreground">Public</p>
          <p className="text-2xl font-bold text-green-600">{stats.public}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted-foreground">Private</p>
          <p className="text-2xl font-bold text-gray-600">{stats.private}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted-foreground">Premium</p>
          <p className="text-2xl font-bold text-yellow-600">{stats.premium}</p>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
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
            <Label htmlFor="type-filter">Filter by Type</Label>
            <Select value={typeFilter} onValueChange={(value: any) => setTypeFilter(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="video">Videos Only</SelectItem>
                <SelectItem value="article">Articles Only</SelectItem>
                <SelectItem value="document">Documents Only</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="visibility-filter">Filter by Visibility</Label>
            <Select value={visibilityFilter} onValueChange={(value: any) => setVisibilityFilter(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Content</SelectItem>
                <SelectItem value="public">Public Only</SelectItem>
                <SelectItem value="private">Private Only</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Content List */}
      <Card className="p-6">
        <div className="space-y-3">
          <h2 className="text-xl font-semibold mb-4">
            Content Library ({filteredContents.length})
          </h2>

          {filteredContents.map((content) => (
            <div
              key={content.id}
              className="flex flex-col md:flex-row md:items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors gap-4"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  {content.type === 'video' ? (
                    <Video className="h-5 w-5 text-blue-500" />
                  ) : content.type === 'document' ? (
                    <FileText className="h-5 w-5 text-orange-500" />
                  ) : (
                    <FileText className="h-5 w-5 text-purple-500" />
                  )}
                  <h3 className="font-semibold truncate">{content.title}</h3>
                  {content.isPublic ? (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded border">
                      <Eye className="h-3 w-3 inline mr-1" />Public
                    </span>
                  ) : (
                    <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded border">
                      <EyeOff className="h-3 w-3 inline mr-1" />Private
                    </span>
                  )}
                  {content.isPremium && (
                    <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded border">
                      <DollarSign className="h-3 w-3 inline mr-1" />Premium
                    </span>
                  )}
                  {content.isDownloadable && (
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded border">
                      <Download className="h-3 w-3 inline mr-1" />Downloadable
                    </span>
                  )}
                  {content.youtubeEmbedId && (
                    <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded border">
                      <Youtube className="h-3 w-3 inline mr-1" />YouTube
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground truncate mt-1">{content.description}</p>
                <div className="flex gap-4 text-xs text-muted-foreground mt-2 flex-wrap">
                  {content.tags && content.tags.length > 0 && (
                    <span>Tags: {content.tags.join(', ')}</span>
                  )}
                  {content.createdAt && (
                    <span>Created: {new Date(content.createdAt.toDate()).toLocaleDateString()}</span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(content)}
                  disabled={!isAdmin && content.createdBy !== currentUser.uid}
                >
                  <Edit2 className="h-4 w-4 mr-1" />
                  Edit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(content.id)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  disabled={!isAdmin && content.createdBy !== currentUser.uid}
                >
                  <Trash2 className="h-4 w-4 mr-1" />
                  Delete
                </Button>
              </div>
            </div>
          ))}

          {filteredContents.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <Video className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No content found matching your filters</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
