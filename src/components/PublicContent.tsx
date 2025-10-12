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
  BookOpen,
  Heart,
  Users as UsersIcon,
  Mail
} from 'lucide-react';
import { db } from '../firebaseConfig';
import {
  collection,
  getDocs,
  query,
  where
} from 'firebase/firestore';
import { Badge } from './ui/badge';

interface PublicContentItem {
  id: string;
  title: string;
  description: string;
  type: 'video' | 'article';
  url: string;
  tags: string[];
  categories: string[];
  createdAt: any;
}

export function PublicContent() {
  const [contents, setContents] = useState<PublicContentItem[]>([]);
  const [filteredContents, setFilteredContents] = useState<PublicContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const [allCategories, setAllCategories] = useState<string[]>([]);

  useEffect(() => {
    loadPublicContent();
  }, []);

  useEffect(() => {
    filterContents();
  }, [contents, searchTerm, selectedCategory]);

  const loadPublicContent = async () => {
    try {
      setLoading(true);
      setError('');

      const categories = new Set<string>();

      // Load only public content
      const contentsRef = collection(db, 'content');
      const q = query(contentsRef, where('isPublic', '==', true));
      const snapshot = await getDocs(q);

      const publicContents = snapshot.docs.map(doc => {
        const data = doc.data();
        const content = { id: doc.id, ...data } as PublicContentItem;

        // Collect categories
        content.categories?.forEach(cat => categories.add(cat));

        return content;
      });

      setContents(publicContents);
      setAllCategories(Array.from(categories));

      console.log('Loaded public content:', publicContents.length);
    } catch (error: any) {
      console.error('Error loading public content:', error);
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

    // Apply category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(content =>
        content.categories?.includes(selectedCategory)
      );
    }

    setFilteredContents(filtered);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-3">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
          <p className="text-muted-foreground">Loading educational content...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary/10 to-primary/5 border-b">
        <div className="container max-w-7xl mx-auto px-6 py-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">
              NMTSA Educational Resources
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover free educational videos and articles about neurologic music therapy
            </p>
          </div>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Alerts */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded flex items-start gap-2">
            <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Video className="h-8 w-8 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {contents.filter(c => c.type === 'video').length}
                </p>
                <p className="text-sm text-muted-foreground">Educational Videos</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <FileText className="h-8 w-8 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {contents.filter(c => c.type === 'article').length}
                </p>
                <p className="text-sm text-muted-foreground">Articles & Resources</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <BookOpen className="h-8 w-8 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{contents.length}</p>
                <p className="text-sm text-muted-foreground">Total Resources</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Search and Filter */}
        <Card className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 space-y-2">
              <Label htmlFor="search">Search Resources</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  type="text"
                  placeholder="Search videos and articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Filter by Category</Label>
              <select
                id="category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="all">All Categories</option>
                {allCategories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Content Grid */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">
              Available Resources ({filteredContents.length})
            </h2>
            <Button onClick={loadPublicContent} variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>

          {filteredContents.length === 0 ? (
            <Card className="p-12">
              <div className="text-center text-muted-foreground">
                <BookOpen className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p className="text-lg font-medium">No content found</p>
                <p className="text-sm mt-2">
                  {searchTerm || selectedCategory !== 'all'
                    ? 'Try adjusting your search or filters'
                    : 'Check back later for new educational resources'}
                </p>
              </div>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredContents.map(content => (
                <Card key={content.id} className="p-6 hover:shadow-xl transition-shadow flex flex-col">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="flex-shrink-0">
                      {content.type === 'video' ? (
                        <div className="p-3 bg-blue-100 rounded-lg">
                          <Video className="h-8 w-8 text-blue-600" />
                        </div>
                      ) : (
                        <div className="p-3 bg-purple-100 rounded-lg">
                          <FileText className="h-8 w-8 text-purple-600" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-lg mb-2 line-clamp-2">{content.title}</h3>
                    </div>
                  </div>

                  {content.description && (
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-1">
                      {content.description}
                    </p>
                  )}

                  {content.tags && content.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {content.tags.slice(0, 4).map(tag => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {content.tags.length > 4 && (
                        <Badge variant="secondary" className="text-xs">
                          +{content.tags.length - 4}
                        </Badge>
                      )}
                    </div>
                  )}

                  <Button
                    className="w-full"
                    onClick={() => window.open(content.url, '_blank')}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    {content.type === 'video' ? 'Watch Video' : 'Read Article'}
                  </Button>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Call to Action Sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="p-3 bg-blue-600 rounded-full">
                <UsersIcon className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-bold text-lg">Our Services</h3>
              <p className="text-sm text-muted-foreground">
                Learn about the neurologic music therapy services we offer
              </p>
              <Button variant="outline" className="mt-2">
                Learn More
              </Button>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="p-3 bg-purple-600 rounded-full">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-bold text-lg">Support NMTSA</h3>
              <p className="text-sm text-muted-foreground">
                Help us continue providing quality education and services
              </p>
              <Button variant="outline" className="mt-2">
                Donate Now
              </Button>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="p-3 bg-green-600 rounded-full">
                <Mail className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-bold text-lg">Get in Touch</h3>
              <p className="text-sm text-muted-foreground">
                Have questions? Want to volunteer? Reach out to us
              </p>
              <Button variant="outline" className="mt-2">
                Contact Us
              </Button>
            </div>
          </Card>
        </div>

        {/* Info Banner */}
        <Card className="p-6 bg-primary/5 border-primary/20">
          <div className="flex gap-4 items-start">
            <AlertCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-lg mb-2">Want Access to More Resources?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Create an account to access exclusive content, personalized learning materials, and connect with
                neurologic music therapy specialists. Our platform offers curated resources for parents, professionals,
                and patients.
              </p>
              <div className="flex gap-2">
                <Button>
                  Create Free Account
                </Button>
                <Button variant="outline">
                  Sign In
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Footer */}
      <div className="border-t mt-12">
        <div className="container max-w-7xl mx-auto px-6 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>&copy; 2025 NMTSA. All rights reserved.</p>
            <p className="mt-2">
              Neurologic Music Therapy Services of Arizona
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
