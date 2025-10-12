import React, { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Upload, FileText, Video, Download } from 'lucide-react';
import { getResources, auth, getUserProfile } from '../firebaseConfig';

export default function AdminResourceView({ onNavigateToUpload }) {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [userRole, setUserRole] = useState('');

  useEffect(() => {
    loadResources();
    loadUserRole();
  }, []);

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
      const fetchedResources = await getResources();
      setResources(fetchedResources);
    } catch (err) {
      setError(err.message || 'Failed to load resources');
    } finally {
      setLoading(false);
    }
  };

  const filterResourcesByType = (type) => {
    if (type === 'video') {
      return resources.filter(resource => resource.type.startsWith('video/'));
    }
    if (type === 'pdf') {
      return resources.filter(resource => resource.type === 'application/pdf');
    }
    return [];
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

  const ResourceCard = ({ resource }) => {
    const isVideo = resource.type.startsWith('video/');
    const canAccess = canAccessResource(resource);
    
    if (!canAccess) return null;

    return (
      <Card className="p-4 space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            {isVideo ? (
              <Video className="h-8 w-8 text-blue-500" />
            ) : (
              <FileText className="h-8 w-8 text-red-500" />
            )}
            <div>
              <h3 className="font-medium truncate">{resource.name}</h3>
              <p className="text-sm text-muted-foreground">
                Uploaded {resource.uploadedAt?.toDate?.()?.toLocaleDateString() || 'Unknown date'}
              </p>
            </div>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() => window.open(resource.url, '_blank')}
          >
            <Download className="h-4 w-4 mr-2" />
            {isVideo ? 'Watch' : 'Download'}
          </Button>
        </div>
        
        {isVideo && (
          <video controls className="w-full max-h-64 rounded">
            <source src={resource.url} type={resource.type} />
            Your browser does not support the video tag.
          </video>
        )}
        
        <div className="text-xs text-muted-foreground">
          Shared with: {resource.sharedWith?.roles?.join(', ') || resource.sharedWith?.users?.length + ' users' || 'Unknown'}
        </div>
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
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Learning Resources</h1>
          <p className="text-muted-foreground">
            Access videos and documents shared with your role
          </p>
        </div>
        {userRole === 'admin' && (
          <Button onClick={onNavigateToUpload}>
            <Upload className="h-4 w-4 mr-2" />
            Upload Resources
          </Button>
        )}
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <Tabs defaultValue="videos" className="space-y-4">
        <TabsList>
          <TabsTrigger value="videos">
            <Video className="h-4 w-4 mr-2" />
            Videos ({videoResources.length})
          </TabsTrigger>
          <TabsTrigger value="pdfs">
            <FileText className="h-4 w-4 mr-2" />
            PDFs ({pdfResources.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="videos" className="space-y-4">
          {videoResources.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No videos available for your role
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {videoResources.map((resource, index) => (
                <ResourceCard key={index} resource={resource} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="pdfs" className="space-y-4">
          {pdfResources.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No PDFs available for your role
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {pdfResources.map((resource, index) => (
                <ResourceCard key={index} resource={resource} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}