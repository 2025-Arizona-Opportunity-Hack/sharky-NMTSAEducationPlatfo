import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { FileUpload } from './FileUpload';
import {
  BookOpen,
  Plus,
  Edit2,
  Trash2,
  Search,
  RefreshCw,
  AlertCircle,
  Eye,
  EyeOff,
  DollarSign,
  FileText,
  Video,
  Folder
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
import { Checkbox } from './ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  thumbnail: string;
  category: string;
  tags: string[];
  isPublic: boolean;
  isPremium: boolean;
  price?: number;
  grantedUsers: string[];
  grantedRoles: string[];
  grantedUserGroups: string[];
  createdAt: any;
  updatedAt: any;
  createdBy: string;
}

interface CourseMaterial {
  id: string;
  courseId: string;
  title: string;
  description: string;
  type: 'video' | 'document' | 'article';
  url: string;
  order: number;
  isDownloadable: boolean;
  createdAt: any;
}

interface CourseManagementProps {
  currentUser: {
    uid: string;
    email: string;
    name: string;
  };
  userRole: string;
}

export function CourseManagement({ currentUser, userRole }: CourseManagementProps) {
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [courseMaterials, setCourseMaterials] = useState<CourseMaterial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Course Form state
  const [isCourseDialogOpen, setIsCourseDialogOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [courseFormData, setCourseFormData] = useState({
    title: '',
    description: '',
    instructor: '',
    thumbnail: '',
    category: '',
    tags: '',
    isPublic: true,
    isPremium: false,
    price: 0,
  });

  // Material Form state
  const [isMaterialDialogOpen, setIsMaterialDialogOpen] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<CourseMaterial | null>(null);
  const [materialFormData, setMaterialFormData] = useState({
    title: '',
    description: '',
    type: 'video' as 'video' | 'document' | 'article',
    url: '',
    isDownloadable: false,
  });

  const isAdmin = userRole === 'admin';

  useEffect(() => {
    loadCourses();
  }, [currentUser.uid, userRole]);

  useEffect(() => {
    filterCourses();
  }, [courses, searchTerm]);

  useEffect(() => {
    if (selectedCourseId) {
      loadCourseMaterials(selectedCourseId);
    }
  }, [selectedCourseId]);

  const loadCourses = async () => {
    try {
      setLoading(true);
      setError('');
      const coursesRef = collection(db, 'courses');

      // Simple query without orderBy - fetch all documents
      const snapshot = await getDocs(coursesRef);
      let coursesList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Course[];

      // Filter in client-side if not admin
      if (!isAdmin) {
        coursesList = coursesList.filter(course => course.createdBy === currentUser.uid);
      }

      // Sort by date in client-side (newest first)
      coursesList.sort((a, b) => {
        const aTime = a.createdAt?.toMillis?.() || 0;
        const bTime = b.createdAt?.toMillis?.() || 0;
        return bTime - aTime;
      });

      setCourses(coursesList);
      console.log('✓ Loaded courses successfully:', coursesList.length);
    } catch (error: any) {
      console.error('Error loading courses:', error);
      setError('Failed to load courses. Please check your Firebase permissions: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const loadCourseMaterials = async (courseId: string) => {
    try {
      const materialsRef = collection(db, 'courses', courseId, 'materials');
      const snapshot = await getDocs(materialsRef);
      let materialsList = snapshot.docs.map(doc => ({
        id: doc.id,
        courseId,
        ...doc.data()
      })) as CourseMaterial[];

      // Sort by order (client-side)
      materialsList.sort((a, b) => (a.order || 0) - (b.order || 0));

      setCourseMaterials(materialsList);
    } catch (error: any) {
      console.error('Error loading materials:', error);
    }
  };

  const filterCourses = () => {
    let filtered = [...courses];

    if (searchTerm) {
      filtered = filtered.filter(course =>
        course.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.instructor?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredCourses(filtered);
  };

  const handleCourseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validate required fields
    if (!courseFormData.title.trim()) {
      setError('Course title is required');
      return;
    }
    if (!courseFormData.description.trim()) {
      setError('Course description is required');
      return;
    }

    setSubmitting(true);

    try {
      const tagsArray = courseFormData.tags.split(',').map(t => t.trim()).filter(Boolean);

      const courseData = {
        title: courseFormData.title.trim(),
        description: courseFormData.description.trim(),
        instructor: courseFormData.instructor.trim() || currentUser.name,
        thumbnail: courseFormData.thumbnail || '',
        category: courseFormData.category.trim() || 'General',
        tags: tagsArray,
        isPublic: courseFormData.isPublic,
        isPremium: courseFormData.isPremium,
        price: courseFormData.isPremium ? Number(courseFormData.price) : 0,
        grantedUsers: editingCourse?.grantedUsers || [],
        grantedRoles: editingCourse?.grantedRoles || [],
        grantedUserGroups: editingCourse?.grantedUserGroups || [],
        updatedAt: Timestamp.now(),
        ...(editingCourse ? {} : {
          createdAt: Timestamp.now(),
          createdBy: currentUser.uid,
        }),
      };

      if (editingCourse) {
        const courseRef = doc(db, 'courses', editingCourse.id);
        await updateDoc(courseRef, courseData);
        setSuccess('✓ Course updated successfully!');
        console.log('Course updated:', editingCourse.id);
      } else {
        const docRef = await addDoc(collection(db, 'courses'), courseData);
        setSuccess('✓ Course created successfully!');
        console.log('Course created with ID:', docRef.id);
      }

      setIsCourseDialogOpen(false);
      setEditingCourse(null);
      resetCourseForm();
      await loadCourses();

      setTimeout(() => setSuccess(''), 5000);
    } catch (error: any) {
      console.error('Error saving course:', error);
      setError(`Failed to save course: ${error.message || 'Unknown error'}. Please check your permissions.`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleMaterialSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourseId) {
      setError('No course selected');
      return;
    }

    setError('');
    setSuccess('');

    // Validate required fields
    if (!materialFormData.title.trim()) {
      setError('Material title is required');
      return;
    }
    if (!materialFormData.url.trim()) {
      setError('Material URL is required. Please upload a file or enter a URL.');
      return;
    }

    setSubmitting(true);

    try {
      const materialData = {
        title: materialFormData.title.trim(),
        description: materialFormData.description.trim(),
        type: materialFormData.type,
        url: materialFormData.url,
        order: editingMaterial ? editingMaterial.order : courseMaterials.length,
        isDownloadable: materialFormData.isDownloadable,
        updatedAt: Timestamp.now(),
        createdAt: editingMaterial ? editingMaterial.createdAt : Timestamp.now(),
      };

      if (editingMaterial) {
        const materialRef = doc(db, 'courses', selectedCourseId, 'materials', editingMaterial.id);
        await updateDoc(materialRef, materialData);
        setSuccess('✓ Material updated successfully!');
        console.log('Material updated:', editingMaterial.id);
      } else {
        const docRef = await addDoc(collection(db, 'courses', selectedCourseId, 'materials'), materialData);
        setSuccess('✓ Material added successfully!');
        console.log('Material added with ID:', docRef.id);
      }

      setIsMaterialDialogOpen(false);
      setEditingMaterial(null);
      resetMaterialForm();
      await loadCourseMaterials(selectedCourseId);

      setTimeout(() => setSuccess(''), 5000);
    } catch (error: any) {
      console.error('Error saving material:', error);
      setError(`Failed to save material: ${error.message || 'Unknown error'}. Please check your permissions.`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCourseEdit = (course: Course) => {
    setEditingCourse(course);
    setCourseFormData({
      title: course.title,
      description: course.description,
      instructor: course.instructor,
      thumbnail: course.thumbnail,
      category: course.category,
      tags: course.tags?.join(', ') || '',
      isPublic: course.isPublic,
      isPremium: course.isPremium || false,
      price: course.price || 0,
    });
    setIsCourseDialogOpen(true);
  };

  const handleCourseDelete = async (courseId: string) => {
    if (!confirm('Are you sure you want to delete this course and all its materials? This action cannot be undone.')) {
      return;
    }

    try {
      setError('');

      // Delete all materials first
      const materialsRef = collection(db, 'courses', courseId, 'materials');
      const materialsSnapshot = await getDocs(materialsRef);
      for (const materialDoc of materialsSnapshot.docs) {
        await deleteDoc(materialDoc.ref);
      }

      // Delete the course
      await deleteDoc(doc(db, 'courses', courseId));
      setSuccess('Course and materials deleted successfully!');
      await loadCourses();
      if (selectedCourseId === courseId) {
        setSelectedCourseId(null);
      }
      setTimeout(() => setSuccess(''), 3000);
    } catch (error: any) {
      console.error('Error deleting course:', error);
      setError('Failed to delete course: ' + error.message);
    }
  };

  const handleMaterialDelete = async (materialId: string) => {
    if (!selectedCourseId) return;
    if (!confirm('Are you sure you want to delete this material?')) return;

    try {
      await deleteDoc(doc(db, 'courses', selectedCourseId, 'materials', materialId));
      setSuccess('Material deleted successfully!');
      await loadCourseMaterials(selectedCourseId);
      setTimeout(() => setSuccess(''), 3000);
    } catch (error: any) {
      console.error('Error deleting material:', error);
      setError('Failed to delete material: ' + error.message);
    }
  };

  const resetCourseForm = () => {
    setCourseFormData({
      title: '',
      description: '',
      instructor: '',
      thumbnail: '',
      category: '',
      tags: '',
      isPublic: true,
      isPremium: false,
      price: 0,
    });
    setEditingCourse(null);
  };

  const resetMaterialForm = () => {
    setMaterialFormData({
      title: '',
      description: '',
      type: 'video',
      url: '',
      isDownloadable: false,
    });
    setEditingMaterial(null);
  };

  const stats = {
    total: courses.length,
    public: courses.filter(c => c.isPublic).length,
    premium: courses.filter(c => c.isPremium).length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-3">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
          <p className="text-muted-foreground">Loading courses...</p>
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
            <h1 className="text-3xl font-bold">Course Management</h1>
            <p className="text-muted-foreground">Create and manage courses with materials</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button onClick={loadCourses} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button size="lg" onClick={() => {
            resetCourseForm();
            setIsCourseDialogOpen(true);
          }}>
            <Plus className="h-5 w-5 mr-2" />
            Create New Course
          </Button>
          <Dialog open={isCourseDialogOpen} onOpenChange={(open: boolean) => {
            setIsCourseDialogOpen(open);
            if (!open) {
              resetCourseForm();
            }
          }}>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl">{editingCourse ? 'Edit Course' : 'Create New Course'}</DialogTitle>
                <DialogDescription className="text-base">
                  Fill in the details below to create a new training program.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCourseSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Course Title *</Label>
                  <Input
                    id="title"
                    value={courseFormData.title}
                    onChange={(e) => setCourseFormData({ ...courseFormData, title: e.target.value })}
                    required
                    placeholder="Introduction to Music Therapy"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    value={courseFormData.description}
                    onChange={(e) => setCourseFormData({ ...courseFormData, description: e.target.value })}
                    required
                    placeholder="Course overview and learning objectives"
                    rows={4}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="instructor">Instructor</Label>
                    <Input
                      id="instructor"
                      value={courseFormData.instructor}
                      onChange={(e) => setCourseFormData({ ...courseFormData, instructor: e.target.value })}
                      placeholder={currentUser.name}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Input
                      id="category"
                      value={courseFormData.category}
                      onChange={(e) => setCourseFormData({ ...courseFormData, category: e.target.value })}
                      placeholder="Fundamentals, Advanced, etc."
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tags">Tags</Label>
                  <Input
                    id="tags"
                    value={courseFormData.tags}
                    onChange={(e) => setCourseFormData({ ...courseFormData, tags: e.target.value })}
                    placeholder="music therapy, neurological, rehabilitation"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Thumbnail Image</Label>
                  <FileUpload
                    onUploadComplete={(url) => setCourseFormData({ ...courseFormData, thumbnail: url })}
                    accept="image/*"
                    folder="courses/thumbnails"
                    maxSizeMB={5}
                    allowGoogleDrive={false}
                  />
                  {courseFormData.thumbnail && (
                    <p className="text-xs text-green-600">Thumbnail uploaded</p>
                  )}
                </div>

                <div className="space-y-3 pt-2 border-t">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="isPublic"
                      checked={courseFormData.isPublic}
                      onCheckedChange={(checked: boolean) => setCourseFormData({ ...courseFormData, isPublic: checked })}
                    />
                    <Label htmlFor="isPublic" className="cursor-pointer flex items-center gap-2">
                      <Eye className="h-4 w-4" />
                      Make this course public
                    </Label>
                  </div>

                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="isPremium"
                      checked={courseFormData.isPremium}
                      onCheckedChange={(checked: boolean) => setCourseFormData({ ...courseFormData, isPremium: checked })}
                    />
                    <Label htmlFor="isPremium" className="cursor-pointer flex items-center gap-2">
                      <DollarSign className="h-4 w-4" />
                      Premium course (paid)
                    </Label>
                  </div>

                  {courseFormData.isPremium && (
                    <div className="space-y-2 ml-6">
                      <Label htmlFor="price">Price ($)</Label>
                      <Input
                        id="price"
                        type="number"
                        min="0"
                        step="0.01"
                        value={courseFormData.price}
                        onChange={(e) => setCourseFormData({ ...courseFormData, price: parseFloat(e.target.value) || 0 })}
                        placeholder="49.99"
                      />
                    </div>
                  )}
                </div>

                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setIsCourseDialogOpen(false)} disabled={submitting}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={submitting}>
                    {submitting ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        {editingCourse ? 'Updating...' : 'Creating...'}
                      </>
                    ) : (
                      editingCourse ? 'Update Course' : 'Create Course'
                    )}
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

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 hover:shadow-lg transition-shadow border-l-4 border-l-blue-500">
          <p className="text-sm text-muted-foreground mb-2">Total Courses</p>
          <p className="text-3xl font-bold">{stats.total}</p>
        </Card>
        <Card className="p-6 hover:shadow-lg transition-shadow border-l-4 border-l-green-500">
          <p className="text-sm text-muted-foreground mb-2">Public</p>
          <p className="text-3xl font-bold text-green-600">{stats.public}</p>
        </Card>
        <Card className="p-6 hover:shadow-lg transition-shadow border-l-4 border-l-yellow-500">
          <p className="text-sm text-muted-foreground mb-2">Premium</p>
          <p className="text-3xl font-bold text-yellow-600">{stats.premium}</p>
        </Card>
      </div>

      {/* Search */}
      <Card className="p-4">
        <div className="space-y-2">
          <Label htmlFor="search">Search Courses</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="search"
              type="text"
              placeholder="Search by title, instructor, or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </Card>

      {/* Courses List with Materials */}
      <Tabs value={selectedCourseId || 'list'} onValueChange={(value: string) => setSelectedCourseId(value === 'list' ? null : value)}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="list">All Courses ({filteredCourses.length})</TabsTrigger>
          {selectedCourseId && (
            <TabsTrigger value={selectedCourseId}>Course Materials</TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="list" className="space-y-3 mt-4">
          {filteredCourses.map((course) => (
            <Card key={course.id} className="p-5 hover:shadow-md transition-all hover:border-primary/50">
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap mb-3">
                    <h3 className="font-bold text-xl text-foreground">{course.title}</h3>
                    {course.isPublic ? (
                      <span className="text-xs bg-green-100 text-green-700 px-2.5 py-1 rounded-full font-medium border border-green-200">
                        <Eye className="h-3 w-3 inline mr-1" />
                        Public
                      </span>
                    ) : (
                      <span className="text-xs bg-orange-100 text-orange-700 px-2.5 py-1 rounded-full font-medium border border-orange-200">
                        <EyeOff className="h-3 w-3 inline mr-1" />
                        Private
                      </span>
                    )}
                    {course.isPremium && (
                      <span className="text-xs bg-yellow-100 text-yellow-700 px-2.5 py-1 rounded-full font-medium border border-yellow-200">
                        <DollarSign className="h-3 w-3 inline" />
                        ${course.price}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{course.description}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>Instructor: <span className="font-medium">{course.instructor}</span></span>
                    {course.category && <span>Category: <span className="font-medium">{course.category}</span></span>}
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <Button size="sm" variant="outline" onClick={() => setSelectedCourseId(course.id)} className="hover:bg-blue-50">
                    <Folder className="h-4 w-4 mr-1" />
                    Materials
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleCourseEdit(course)} className="hover:bg-blue-50">
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleCourseDelete(course.id)} className="text-red-600 hover:bg-red-50 hover:border-red-300">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}

          {filteredCourses.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <BookOpen className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No courses found</p>
            </div>
          )}
        </TabsContent>

        {selectedCourseId && (
          <TabsContent value={selectedCourseId} className="space-y-3 mt-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">Course Materials ({courseMaterials.length})</h2>
              <Dialog open={isMaterialDialogOpen} onOpenChange={setIsMaterialDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" onClick={() => { resetMaterialForm(); setIsMaterialDialogOpen(true); }}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Material
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Add Course Material</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleMaterialSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="mat-title">Title *</Label>
                      <Input
                        id="mat-title"
                        value={materialFormData.title}
                        onChange={(e) => setMaterialFormData({ ...materialFormData, title: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="mat-desc">Description</Label>
                      <Textarea
                        id="mat-desc"
                        value={materialFormData.description}
                        onChange={(e) => setMaterialFormData({ ...materialFormData, description: e.target.value })}
                        rows={2}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Upload Material</Label>
                      <FileUpload
                        onUploadComplete={(url, fileName, fileType) => {
                          // Auto-detect material type based on file type
                          let detectedType: 'video' | 'document' | 'article' = 'document';
                          if (fileType.startsWith('video/')) {
                            detectedType = 'video';
                          } else if (fileType.includes('pdf') || fileType.includes('document') || fileType.includes('word')) {
                            detectedType = 'document';
                          }

                          setMaterialFormData({
                            ...materialFormData,
                            url,
                            type: detectedType,
                            title: materialFormData.title || fileName.replace(/\.[^/.]+$/, '') // Use filename if title is empty
                          });
                        }}
                        folder={`courses/${selectedCourseId}/materials`}
                        maxSizeMB={500}
                      />
                      {materialFormData.url && (
                        <p className="text-xs text-green-600 flex items-center gap-1">
                          <FileText className="h-3 w-3" />
                          File uploaded successfully ({materialFormData.type})
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="downloadable"
                        checked={materialFormData.isDownloadable}
                        onCheckedChange={(checked: boolean) => setMaterialFormData({ ...materialFormData, isDownloadable: checked })}
                      />
                      <Label htmlFor="downloadable">Allow download</Label>
                    </div>
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setIsMaterialDialogOpen(false)} disabled={submitting}>
                        Cancel
                      </Button>
                      <Button type="submit" disabled={submitting}>
                        {submitting ? (
                          <>
                            <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                            {editingMaterial ? 'Updating...' : 'Adding...'}
                          </>
                        ) : (
                          editingMaterial ? 'Update Material' : 'Add Material'
                        )}
                      </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            {courseMaterials.map((material) => (
              <Card key={material.id} className="p-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  {material.type === 'video' ? <Video className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
                  <div>
                    <h4 className="font-medium">{material.title}</h4>
                    <p className="text-xs text-muted-foreground">{material.description}</p>
                  </div>
                </div>
                <Button size="sm" variant="outline" onClick={() => handleMaterialDelete(material.id)} className="text-red-600">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </Card>
            ))}

            {courseMaterials.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <p>No materials added yet</p>
              </div>
            )}
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}