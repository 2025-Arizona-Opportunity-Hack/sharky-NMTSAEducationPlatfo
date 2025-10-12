import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { db } from '../firebaseConfig';
import { doc, getDoc, collection, getDocs, query, orderBy } from 'firebase/firestore';
import {
  ArrowLeft,
  FileText,
  Video,
  Image as ImageIcon,
  FileType,
  AlignLeft,
  Play,
  Download,
  RefreshCw,
} from 'lucide-react';

interface CourseMaterial {
  id: string;
  title: string;
  description?: string;
  type: 'video' | 'article' | 'document';
  url: string;
  youtubeEmbedId?: string;
  order: number;
  isDownloadable: boolean;
  duration?: string;
  content?: string;
}

interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  thumbnail?: string;
  category?: string;
  isPublic: boolean;
  isPremium: boolean;
  price?: number;
  createdAt: any;
}

interface CourseMaterialsProps {
  courseId: string;
  onBack: () => void;
}

export function CourseMaterials({ courseId, onBack }: CourseMaterialsProps) {
  const [course, setCourse] = useState<Course | null>(null);
  const [materials, setMaterials] = useState<CourseMaterial[]>([]);
  const [selectedMaterial, setSelectedMaterial] = useState<CourseMaterial | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadCourseAndMaterials();
  }, [courseId]);

  const loadCourseAndMaterials = async () => {
    try {
      setLoading(true);
      setError('');

      // Load course details
      const courseDoc = await getDoc(doc(db, 'courses', courseId));
      if (!courseDoc.exists()) {
        setError('Course not found');
        return;
      }

      const courseData = {
        id: courseDoc.id,
        ...courseDoc.data()
      } as Course;
      setCourse(courseData);

      // Load course materials
      const materialsRef = collection(db, 'courses', courseId, 'materials');
      const snapshot = await getDocs(materialsRef);

      let materialsList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as CourseMaterial[];

      // Sort by order (client-side)
      materialsList.sort((a, b) => (a.order || 0) - (b.order || 0));

      setMaterials(materialsList);

      // Select first material by default
      if (materialsList.length > 0) {
        setSelectedMaterial(materialsList[0]);
      }
    } catch (error: any) {
      console.error('Error loading course materials:', error);
      setError('Failed to load course materials');
    } finally {
      setLoading(false);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'video':
        return Video;
      case 'article':
        return AlignLeft;
      case 'document':
        return FileText;
      default:
        return FileText;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'video':
        return 'bg-red-500/10 text-red-600 dark:text-red-400';
      case 'article':
        return 'bg-orange-500/10 text-orange-600 dark:text-orange-400';
      case 'document':
        return 'bg-green-500/10 text-green-600 dark:text-green-400';
      default:
        return 'bg-gray-500/10 text-gray-600 dark:text-gray-400';
    }
  };

  const handleDownload = (url: string, fileName: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
          <p className="text-muted-foreground">Loading course materials...</p>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center space-y-3">
          <p className="text-muted-foreground">Course not found</p>
          <Button onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Courses
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="border-b border-border bg-background sticky top-0 z-10">
        <div className="p-4 lg:p-6 max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Courses
            </Button>
            <Button onClick={loadCourseAndMaterials} variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
          <div>
            <h1>{course.title}</h1>
            <p className="text-muted-foreground">{course.description}</p>
          </div>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mt-4">
              {error}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Materials List */}
        <div className="w-80 border-r border-border bg-muted/30 hidden lg:block">
          <ScrollArea className="h-full">
            <div className="p-4 space-y-2">
              <h3 className="mb-3">Course Materials</h3>
              {materials.map((material) => {
                const Icon = getIcon(material.type);
                return (
                  <Card
                    key={material.id}
                    className={`p-3 cursor-pointer transition-all hover:shadow-md ${
                      selectedMaterial?.id === material.id
                        ? 'border-primary bg-accent'
                        : ''
                    }`}
                    onClick={() => setSelectedMaterial(material)}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0 ${getTypeColor(
                          material.type
                        )}`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm mb-1 line-clamp-2">
                          {material.title}
                        </p>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="text-xs">
                            {material.type}
                          </Badge>
                          {material.duration && (
                            <span className="text-xs text-muted-foreground">
                              {material.duration}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </ScrollArea>
        </div>

        {/* Material Viewer */}
        <div className="flex-1 overflow-auto">
          <div className="p-6 lg:p-8 max-w-4xl mx-auto">
            {selectedMaterial ? (
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={getTypeColor(selectedMaterial.type)}>
                      {selectedMaterial.type}
                    </Badge>
                    {selectedMaterial.duration && (
                      <span className="text-sm text-muted-foreground">
                        {selectedMaterial.duration}
                      </span>
                    )}
                  </div>
                  <h2>{selectedMaterial.title}</h2>
                </div>

                {/* Material Content */}
                <Card className="overflow-hidden">
                  {selectedMaterial.type === 'video' && (
                    <div className="aspect-video bg-black">
                      {selectedMaterial.youtubeEmbedId ? (
                        <iframe
                          src={`https://www.youtube.com/embed/${selectedMaterial.youtubeEmbedId}`}
                          title={selectedMaterial.title}
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full"
                        />
                      ) : selectedMaterial.url && selectedMaterial.url.includes('drive.google.com') ? (
                        <iframe
                          src={selectedMaterial.url}
                          title={selectedMaterial.title}
                          frameBorder="0"
                          className="w-full h-full"
                          allow="autoplay"
                        />
                      ) : selectedMaterial.url ? (
                        <video
                          controls
                          className="w-full h-full"
                          src={selectedMaterial.url}
                        >
                          Your browser does not support the video tag.
                        </video>
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <div className="text-center text-white space-y-4">
                            <div className="h-16 w-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto">
                              <Play className="h-8 w-8" />
                            </div>
                            <p>No video available</p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {selectedMaterial.type === 'article' && (
                    <div className="p-8">
                      <div className="prose dark:prose-invert max-w-none">
                        {selectedMaterial.content ? (
                          <pre className="whitespace-pre-wrap font-sans">
                            {selectedMaterial.content}
                          </pre>
                        ) : selectedMaterial.description ? (
                          <p>{selectedMaterial.description}</p>
                        ) : (
                          <p className="text-muted-foreground">No content available</p>
                        )}
                      </div>
                    </div>
                  )}

                  {selectedMaterial.type === 'document' && (
                    <div>
                      {selectedMaterial.url && selectedMaterial.url.includes('drive.google.com') ? (
                        <iframe
                          src={selectedMaterial.url}
                          title={selectedMaterial.title}
                          className="w-full h-[600px]"
                          frameBorder="0"
                        />
                      ) : selectedMaterial.url && (selectedMaterial.url.endsWith('.pdf') || selectedMaterial.url.includes('pdf')) ? (
                        <iframe
                          src={selectedMaterial.url}
                          title={selectedMaterial.title}
                          className="w-full h-[600px]"
                          frameBorder="0"
                        />
                      ) : (
                        <div className="p-12 text-center space-y-4">
                          <div
                            className={`h-20 w-20 ${getTypeColor(
                              selectedMaterial.type
                            )} rounded-full flex items-center justify-center mx-auto`}
                          >
                            <FileText className="h-10 w-10" />
                          </div>
                          <div>
                            <h3>{selectedMaterial.title}</h3>
                            <p className="text-muted-foreground">Document</p>
                            {selectedMaterial.description && (
                              <p className="text-sm text-muted-foreground mt-2">
                                {selectedMaterial.description}
                              </p>
                            )}
                          </div>
                          {selectedMaterial.isDownloadable && selectedMaterial.url && (
                            <Button onClick={() => handleDownload(selectedMaterial.url, selectedMaterial.title)}>
                              <Download className="h-4 w-4 mr-2" />
                              Download File
                            </Button>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </Card>

                {/* Download button for downloadable materials */}
                {selectedMaterial.isDownloadable && selectedMaterial.url && selectedMaterial.type !== 'document' && (
                  <div className="flex justify-center">
                    <Button onClick={() => handleDownload(selectedMaterial.url, selectedMaterial.title)}>
                      <Download className="h-4 w-4 mr-2" />
                      Download Material
                    </Button>
                  </div>
                )}

                {/* Navigation */}
                <div className="flex items-center justify-between pt-4">
                  <Button
                    variant="outline"
                    disabled={materials[0].id === selectedMaterial.id}
                    onClick={() => {
                      const currentIndex = materials.findIndex(
                        (m) => m.id === selectedMaterial.id
                      );
                      if (currentIndex > 0) {
                        setSelectedMaterial(materials[currentIndex - 1]);
                      }
                    }}
                  >
                    Previous
                  </Button>
                  <span className="text-sm text-muted-foreground">
                    {materials.findIndex((m) => m.id === selectedMaterial.id) +
                      1}{' '}
                    of {materials.length}
                  </span>
                  <Button
                    disabled={
                      materials[materials.length - 1].id === selectedMaterial.id
                    }
                    onClick={() => {
                      const currentIndex = materials.findIndex(
                        (m) => m.id === selectedMaterial.id
                      );
                      if (currentIndex < materials.length - 1) {
                        setSelectedMaterial(materials[currentIndex + 1]);
                      }
                    }}
                  >
                    Next
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <p>No materials available for this course</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
