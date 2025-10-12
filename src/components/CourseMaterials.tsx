import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { getCourseById, getCourseMaterials } from '../firebaseConfig';
import {
  ArrowLeft,
  FileText,
  Video,
  Image as ImageIcon,
  FileType,
  AlignLeft,
  Play,
  Download,
} from 'lucide-react';

interface CourseMaterialsProps {
  courseId: string;
  onBack: () => void;
}

export function CourseMaterials({ courseId, onBack }: CourseMaterialsProps) {
  const [course, setCourse] = useState<any>(null);
  const [materials, setMaterials] = useState<any[]>([]);
  const [selectedMaterial, setSelectedMaterial] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCourseData();
  }, [courseId]);

  useEffect(() => {
    if (materials.length > 0 && !selectedMaterial) {
      setSelectedMaterial(materials[0]);
    }
  }, [materials, selectedMaterial]);

  const loadCourseData = async () => {
    try {
      setLoading(true);
      const [courseData, materialsData] = await Promise.all([
        getCourseById(courseId),
        getCourseMaterials(courseId)
      ]);
      
      setCourse(courseData);
      setMaterials(materialsData);
    } catch (error) {
      console.error('Error loading course data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          <p className="mt-4 text-muted-foreground">Loading course materials...</p>
        </div>
      </div>
    );
  }

  if (!course) return null;

  const getIcon = (type: string) => {
    switch (type) {
      case 'video':
        return Video;
      case 'image':
        return ImageIcon;
      case 'pdf':
        return FileType;
      case 'document':
        return FileText;
      case 'text':
        return AlignLeft;
      default:
        return FileText;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'video':
        return 'bg-red-500/10 text-red-600 dark:text-red-400';
      case 'image':
        return 'bg-blue-500/10 text-blue-600 dark:text-blue-400';
      case 'pdf':
        return 'bg-purple-500/10 text-purple-600 dark:text-purple-400';
      case 'document':
        return 'bg-green-500/10 text-green-600 dark:text-green-400';
      case 'text':
        return 'bg-orange-500/10 text-orange-600 dark:text-orange-400';
      default:
        return 'bg-gray-500/10 text-gray-600 dark:text-gray-400';
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="border-b border-border bg-background sticky top-0 z-10">
        <div className="p-4 lg:p-6 max-w-7xl mx-auto">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Courses
          </Button>
          <div>
            <h1>{course.title}</h1>
            <p className="text-muted-foreground">{course.description}</p>
          </div>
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
                    <div className="aspect-video bg-black flex items-center justify-center">
                      <div className="text-center text-white space-y-4">
                        <div className="h-16 w-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto">
                          <Play className="h-8 w-8" />
                        </div>
                        <p>Video Player</p>
                        <p className="text-sm text-white/60">
                          {selectedMaterial.duration}
                        </p>
                      </div>
                    </div>
                  )}

                  {selectedMaterial.type === 'image' && selectedMaterial.url && (
                    <img
                      src={selectedMaterial.url}
                      alt={selectedMaterial.title}
                      className="w-full h-auto"
                    />
                  )}

                  {selectedMaterial.type === 'text' && (
                    <div className="p-8">
                      <div className="prose dark:prose-invert max-w-none">
                        <pre className="whitespace-pre-wrap font-sans">
                          {selectedMaterial.content}
                        </pre>
                      </div>
                    </div>
                  )}

                  {(selectedMaterial.type === 'pdf' ||
                    selectedMaterial.type === 'document') && (
                    <div className="p-12 text-center space-y-4">
                      <div
                        className={`h-20 w-20 ${getTypeColor(
                          selectedMaterial.type
                        )} rounded-full flex items-center justify-center mx-auto`}
                      >
                        {selectedMaterial.type === 'pdf' ? (
                          <FileType className="h-10 w-10" />
                        ) : (
                          <FileText className="h-10 w-10" />
                        )}
                      </div>
                      <div>
                        <h3>{selectedMaterial.title}</h3>
                        <p className="text-muted-foreground">
                          {selectedMaterial.type.toUpperCase()} Document
                        </p>
                      </div>
                      <Button>
                        <Download className="h-4 w-4 mr-2" />
                        Download File
                      </Button>
                    </div>
                  )}
                </Card>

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