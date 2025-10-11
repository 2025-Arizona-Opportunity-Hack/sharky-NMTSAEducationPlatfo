import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Music, Users, GraduationCap, Mic } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: Music,
      title: 'Individual Therapy Sessions',
      description: 'Weekly, hour-long, one-on-one neurologic music therapy sessions tailored to each client\'s unique needs and goals.',
      pricing: 'Paid Service',
      isPaid: true,
      features: [
        'Personalized treatment plans',
        'Evidence-based interventions',
        'Progress tracking and documentation',
        'Family consultation included'
      ]
    },
    {
      icon: Mic,
      title: 'Adapted Music Lessons',
      description: 'Specialized private music lessons integrating therapeutic supports to optimize learning for students with disabilities.',
      pricing: 'Paid Service',
      isPaid: true,
      features: [
        'Adaptive instruments and technology',
        'Multi-sensory learning approaches',
        'Therapeutic technique integration',
        'Individualized lesson plans'
      ]
    },
    {
      icon: Users,
      title: 'Community Education',
      description: 'Free workshops and training for families, caregivers, and community members supporting individuals with neurologic conditions.',
      pricing: 'Free',
      isPaid: false,
      features: [
        'Family workshops',
        'Caregiver training sessions',
        'Communication strategy education',
        'Behavioral support techniques'
      ]
    },
    {
      icon: GraduationCap,
      title: 'Professional Development',
      description: 'Consultation and collaboration opportunities for therapy professionals seeking to enhance their practice.',
      pricing: 'Free/Paid Options',
      isPaid: false,
      features: [
        'Peer consultation sessions',
        'Clinical supervision',
        'Continuing education credits',
        'Collaborative case discussions'
      ]
    }
  ];

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl lg:text-4xl mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground">
            We offer a range of evidence-based services to support individuals with neurologic conditions, their families, and therapy professionals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4 mb-4">
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3>{service.title}</h3>
                      <Badge variant={service.isPaid ? 'default' : 'secondary'}>
                        {service.pricing}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      {service.description}
                    </p>
                  </div>
                </div>

                <ul className="space-y-2 ml-16">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2 text-sm">
                      <span className="text-primary mt-0.5">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
