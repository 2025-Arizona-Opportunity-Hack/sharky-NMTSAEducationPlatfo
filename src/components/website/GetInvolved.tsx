import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Heart, Briefcase, Calendar, GraduationCap } from 'lucide-react';

export function GetInvolved() {
  const opportunities = [
    {
      icon: Heart,
      title: 'Volunteer Opportunities',
      type: 'FREE',
      description: 'Join our team of dedicated volunteers supporting therapy sessions and community events.',
      activities: [
        'Session assistance',
        'Event support',
        'Administrative help',
        'Community outreach'
      ]
    },
    {
      icon: Briefcase,
      title: 'Internships & Practicums',
      type: 'FREE',
      description: 'Clinical training opportunities for music therapy students and professionals.',
      activities: [
        'Clinical observation',
        'Supervised practice',
        'Professional mentorship',
        'Research collaboration'
      ]
    },
    {
      icon: Calendar,
      title: 'Community Events',
      type: 'FREE',
      description: 'Free public events promoting awareness and education about neurologic music therapy.',
      activities: [
        'Open house events',
        'Awareness workshops',
        'Community performances',
        'Educational seminars'
      ]
    },
    {
      icon: GraduationCap,
      title: 'Workshops & Training',
      type: 'FREE',
      description: 'Free educational opportunities for families, caregivers, and professionals.',
      activities: [
        'Parent training sessions',
        'Professional workshops',
        'Caregiver support groups',
        'Skill-building seminars'
      ]
    }
  ];

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="get-involved" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl lg:text-4xl mb-4">Get Involved</h2>
          <p className="text-lg text-muted-foreground">
            Join our community through volunteer opportunities, educational events, and professional development programs—all offered free of charge.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {opportunities.map((opportunity, index) => {
            const Icon = opportunity.icon;
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4 mb-4">
                  <div className="h-12 w-12 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3>{opportunity.title}</h3>
                      <span className="text-xs px-2 py-1 bg-green-500/10 text-green-700 dark:text-green-400 rounded-full">
                        {opportunity.type}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      {opportunity.description}
                    </p>
                  </div>
                </div>

                <div className="ml-16 space-y-3">
                  <ul className="space-y-1">
                    {opportunity.activities.map((activity, actIndex) => (
                      <li key={actIndex} className="flex items-start gap-2 text-sm">
                        <span className="text-primary mt-0.5">✓</span>
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    onClick={scrollToContact}
                  >
                    Learn More
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Card className="p-8 max-w-2xl mx-auto bg-gradient-to-br from-primary/5 to-accent/20">
            <h3 className="mb-2">Make a Difference</h3>
            <p className="text-muted-foreground mb-6">
              Whether you're a student, professional, or community member, there are many ways to support our mission and learn about neurologic music therapy.
            </p>
            <Button size="lg" onClick={scrollToContact}>
              Get Started Today
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
}
