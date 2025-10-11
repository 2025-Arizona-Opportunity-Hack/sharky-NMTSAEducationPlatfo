import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { FileText, Video, BookOpen, Download } from 'lucide-react';

export function Resources() {
  const resources = [
    {
      icon: FileText,
      title: 'What is Neurologic Music Therapy?',
      description: 'Learn about the science and practice of NMT and how it can help.',
      type: 'Article',
      color: 'bg-blue-500/10 text-blue-600'
    },
    {
      icon: Video,
      title: 'Session Overview Video',
      description: 'Watch a demonstration of a typical therapy session.',
      type: 'Video',
      color: 'bg-purple-500/10 text-purple-600'
    },
    {
      icon: BookOpen,
      title: 'Family Resource Guide',
      description: 'Helpful information for families new to music therapy.',
      type: 'PDF',
      color: 'bg-green-500/10 text-green-600'
    },
    {
      icon: Download,
      title: 'Techniques & Strategies',
      description: 'Evidence-based techniques used in our therapy sessions.',
      type: 'PDF',
      color: 'bg-orange-500/10 text-orange-600'
    }
  ];

  return (
    <section id="resources" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl lg:text-4xl mb-4">Educational Resources</h2>
          <p className="text-lg text-muted-foreground">
            Access free resources to learn more about neurologic music therapy and how it can support you or your loved ones.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {resources.map((resource, index) => {
            const Icon = resource.icon;
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-all group">
                <div className={`h-12 w-12 ${resource.color} rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-xs px-2 py-1 bg-muted rounded-full">
                  {resource.type}
                </span>
                <h3 className="mt-3 mb-2 text-base">{resource.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {resource.description}
                </p>
                <Button variant="ghost" size="sm" className="w-full group-hover:bg-accent">
                  Access Resource
                </Button>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Card className="p-8 max-w-3xl mx-auto">
            <h3 className="mb-2">Client Portal Access</h3>
            <p className="text-muted-foreground mb-6">
              Enrolled clients can access personalized materials, session notes, and progress reports through our secure client portal.
            </p>
            <Button variant="outline" size="lg">
              Login to Client Portal
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
}
