import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import {
  Download,
  FileText,
  Image as ImageIcon,
  Music,
  Video,
  File,
  Search,
  Filter,
  FolderOpen,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';

interface Resource {
  id: string;
  name: string;
  type: 'pdf' | 'image' | 'audio' | 'video' | 'document' | 'worksheet';
  size: string;
  downloadCount: number;
  category: string;
  url: string;
  description: string;
  uploadDate: string;
}

const mockResources: Resource[] = [
  {
    id: '1',
    name: 'NMT Trigger Point Reference Chart',
    type: 'pdf',
    size: '2.4 MB',
    downloadCount: 1234,
    category: 'Reference Materials',
    url: '#',
    description: 'Comprehensive chart showing common trigger points and referral patterns',
    uploadDate: '2024-10-01'
  },
  {
    id: '2',
    name: 'Assessment Form Template',
    type: 'pdf',
    size: '856 KB',
    downloadCount: 892,
    category: 'Forms & Templates',
    url: '#',
    description: 'Professional client assessment form for NMT sessions',
    uploadDate: '2024-09-15'
  },
  {
    id: '3',
    name: 'Anatomy Muscle Diagrams',
    type: 'image',
    size: '5.2 MB',
    downloadCount: 2103,
    category: 'Visual Aids',
    url: '#',
    description: 'High-resolution anatomical diagrams for study and reference',
    uploadDate: '2024-08-20'
  },
  {
    id: '4',
    name: 'Guided Meditation for Pain Relief',
    type: 'audio',
    size: '12.8 MB',
    downloadCount: 567,
    category: 'Audio Resources',
    url: '#',
    description: 'Calming meditation track for clients to use between sessions',
    uploadDate: '2024-10-05'
  },
  {
    id: '5',
    name: 'Self-Care Exercise Worksheet',
    type: 'worksheet',
    size: '1.1 MB',
    downloadCount: 1456,
    category: 'Client Worksheets',
    url: '#',
    description: 'Printable worksheet for tracking home exercises and self-care',
    uploadDate: '2024-09-28'
  },
  {
    id: '6',
    name: 'Clinical Protocol Guide',
    type: 'document',
    size: '3.7 MB',
    downloadCount: 789,
    category: 'Clinical Guides',
    url: '#',
    description: 'Step-by-step protocols for treating common conditions',
    uploadDate: '2024-09-10'
  },
  {
    id: '7',
    name: 'Relaxing Background Music for Sessions',
    type: 'audio',
    size: '8.5 MB',
    downloadCount: 334,
    category: 'Audio Resources',
    url: '#',
    description: 'Soothing instrumental music to enhance therapy environment',
    uploadDate: '2024-08-15'
  },
  {
    id: '8',
    name: 'Pain Scale Assessment Tool',
    type: 'pdf',
    size: '412 KB',
    downloadCount: 1678,
    category: 'Forms & Templates',
    url: '#',
    description: 'Visual analog scale for tracking client pain levels',
    uploadDate: '2024-10-08'
  }
];

export function ResourcesManager() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [downloadedIds, setDownloadedIds] = useState<Set<string>>(new Set());

  const categories = ['all', ...Array.from(new Set(mockResources.map(r => r.category)))];

  const filteredResources = mockResources.filter(resource => {
    const matchesSearch = resource.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDownload = (resourceId: string, resourceName: string) => {
    setDownloadedIds(prev => new Set([...prev, resourceId]));
    alert(`Downloading: ${resourceName}\n(This would trigger actual download in production)`);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return FileText;
      case 'image':
        return ImageIcon;
      case 'audio':
        return Music;
      case 'video':
        return Video;
      case 'worksheet':
        return FileText;
      case 'document':
        return File;
      default:
        return File;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'pdf':
        return 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300';
      case 'image':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300';
      case 'audio':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300';
      case 'video':
        return 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300';
      case 'worksheet':
        return 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300';
      case 'document':
        return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  const totalDownloads = mockResources.reduce((sum, r) => sum + r.downloadCount, 0);

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm mb-1">Total Resources</p>
              <p className="text-3xl font-bold">{mockResources.length}</p>
            </div>
            <div className="h-12 w-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <FolderOpen className="h-6 w-6" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm mb-1">Your Downloads</p>
              <p className="text-3xl font-bold">{downloadedIds.size}</p>
            </div>
            <div className="h-12 w-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <Download className="h-6 w-6" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm mb-1">Total Downloads</p>
              <p className="text-3xl font-bold">{totalDownloads.toLocaleString()}</p>
            </div>
            <div className="h-12 w-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <CheckCircle2 className="h-6 w-6" />
            </div>
          </div>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search resources..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="whitespace-nowrap"
              >
                {category === 'all' ? (
                  <>
                    <Filter className="h-4 w-4 mr-2" />
                    All Resources
                  </>
                ) : (
                  category
                )}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredResources.map((resource) => {
          const Icon = getIcon(resource.type);
          const isDownloaded = downloadedIds.has(resource.id);

          return (
            <Card
              key={resource.id}
              className="p-5 hover:shadow-lg transition-all border-l-4 border-l-purple-500"
            >
              <div className="flex gap-4">
                {/* Icon */}
                <div className={`h-14 w-14 ${getTypeColor(resource.type)} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <Icon className="h-7 w-7" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-base line-clamp-1">
                      {resource.name}
                    </h3>
                    {isDownloaded && (
                      <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                    )}
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                    {resource.description}
                  </p>

                  <div className="flex items-center gap-3 mb-3 text-xs text-muted-foreground">
                    <Badge variant="secondary" className="text-xs">
                      {resource.type.toUpperCase()}
                    </Badge>
                    <span>{resource.size}</span>
                    <span>•</span>
                    <span>{resource.downloadCount.toLocaleString()} downloads</span>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => handleDownload(resource.id, resource.name)}
                      className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => alert('Preview opened')}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Preview
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredResources.length === 0 && (
        <Card className="p-12 text-center">
          <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">No resources found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filters</p>
        </Card>
      )}

      {/* Info Banner */}
      <Card className="p-4 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
        <div className="flex gap-3">
          <Download className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold text-blue-900 dark:text-blue-100 mb-1">
              Downloadable Resources
            </p>
            <p className="text-blue-700 dark:text-blue-300">
              All resources are provided free of charge to support your learning and practice.
              These materials are for educational purposes only and may not be redistributed commercially.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
