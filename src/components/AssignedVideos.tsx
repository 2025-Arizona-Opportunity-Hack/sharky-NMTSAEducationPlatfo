import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { assignedVideos } from '../lib/mockData';
import { Play, CheckCircle2, Clock, User, Calendar, FileText } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

export function AssignedVideos() {
  const [selectedVideo, setSelectedVideo] = useState<typeof assignedVideos[0] | null>(null);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Play className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Assigned</p>
              <p className="text-2xl">{assignedVideos.length}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-green-500/10 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Completed</p>
              <p className="text-2xl">{assignedVideos.filter(v => v.completed).length}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-orange-500/10 rounded-lg flex items-center justify-center">
              <Clock className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">In Progress</p>
              <p className="text-2xl">{assignedVideos.filter(v => !v.completed).length}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Video List */}
      <div className="space-y-4">
        <h3>Assigned Videos</h3>
        <div className="grid gap-4">
          {assignedVideos.map((video) => (
            <Card
              key={video.id}
              className="overflow-hidden hover:shadow-lg transition-all cursor-pointer"
              onClick={() => setSelectedVideo(video)}
            >
              <div className="grid md:grid-cols-[240px,1fr] gap-4">
                {/* Thumbnail */}
                <div className="relative aspect-video md:aspect-square bg-muted">
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                    <div className="h-12 w-12 bg-white/90 rounded-full flex items-center justify-center">
                      <Play className="h-6 w-6 text-primary ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 text-white text-xs rounded">
                    {video.duration}
                  </div>
                  {video.completed && (
                    <div className="absolute top-2 right-2">
                      <Badge className="bg-green-600 hover:bg-green-600">
                        <CheckCircle2 className="h-3 w-3 mr-1" />
                        Completed
                      </Badge>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-4 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="mb-1">{video.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {video.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-4 mt-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      <span>{video.assignedBy}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>Assigned {formatDate(video.assignedDate)}</span>
                    </div>
                  </div>

                  {video.notes && (
                    <div className="mt-3 p-3 bg-accent rounded-lg">
                      <div className="flex items-start gap-2">
                        <FileText className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        <p className="text-sm">{video.notes}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Video Player Dialog */}
      <Dialog open={!!selectedVideo} onOpenChange={() => setSelectedVideo(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>{selectedVideo?.title}</DialogTitle>
          </DialogHeader>
          {selectedVideo && (
            <div className="space-y-4">
              {/* Video Player Placeholder */}
              <div className="aspect-video bg-black rounded-lg flex items-center justify-center">
                <div className="text-center text-white space-y-4">
                  <div className="h-20 w-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto">
                    <Play className="h-10 w-10" />
                  </div>
                  <p>Video Player</p>
                  <p className="text-sm text-white/60">{selectedVideo.duration}</p>
                </div>
              </div>

              {/* Video Info */}
              <div className="space-y-3">
                <p className="text-muted-foreground">{selectedVideo.description}</p>
                
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span>Assigned by {selectedVideo.assignedBy}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>{formatDate(selectedVideo.assignedDate)}</span>
                  </div>
                </div>

                {selectedVideo.notes && (
                  <Card className="p-4 bg-accent">
                    <div className="flex items-start gap-3">
                      <FileText className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm mb-1">Therapist Notes</h4>
                        <p className="text-sm text-muted-foreground">{selectedVideo.notes}</p>
                      </div>
                    </div>
                  </Card>
                )}

                <div className="flex gap-3 pt-2">
                  <Button 
                    className="flex-1"
                    onClick={() => {
                      // Mark as completed logic would go here
                      setSelectedVideo(null);
                    }}
                  >
                    {selectedVideo.completed ? 'Completed' : 'Mark as Complete'}
                  </Button>
                  <Button variant="outline" onClick={() => setSelectedVideo(null)}>
                    Close
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
