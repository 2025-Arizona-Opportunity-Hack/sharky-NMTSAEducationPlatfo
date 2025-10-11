import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { CreditCard, Building2, Heart, Users } from 'lucide-react';

export function Funding() {
  const fundingSources = [
    {
      icon: CreditCard,
      title: 'Private Pay',
      description: 'Direct payment for services with flexible scheduling and personalized care plans.',
      accepted: true,
      details: [
        'Competitive rates',
        'Flexible payment plans available',
        'Receipts for insurance reimbursement',
        'Sliding scale options considered'
      ]
    },
    {
      icon: Building2,
      title: 'Insurance',
      description: 'We work with various insurance providers to maximize your coverage benefits.',
      accepted: true,
      details: [
        'In-network with select providers',
        'Out-of-network benefits accepted',
        'Pre-authorization assistance',
        'Documentation for claims'
      ]
    },
    {
      icon: Users,
      title: 'AHCCCS/Medicaid',
      description: 'Arizona Health Care Cost Containment System coverage for eligible individuals.',
      accepted: true,
      details: [
        'AHCCCS provider',
        'DDD/DES services',
        'ALTCS long-term care',
        'Prior authorization support'
      ]
    },
    {
      icon: Heart,
      title: 'Scholarships & Grants',
      description: 'Limited scholarship opportunities and grant funding for qualifying families.',
      accepted: true,
      details: [
        'Need-based scholarships',
        'Community grant partnerships',
        'Application assistance',
        'Financial counseling available'
      ]
    }
  ];

  return (
    <section id="funding" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl lg:text-4xl mb-4">Funding & Payment Options</h2>
          <p className="text-lg text-muted-foreground">
            We accept multiple payment sources to ensure our services are accessible to those who need them.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {fundingSources.map((source, index) => {
            const Icon = source.icon;
            return (
              <Card key={index} className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="h-12 w-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="h-6 w-6 text-secondary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3>{source.title}</h3>
                      {source.accepted && (
                        <Badge variant="secondary" className="bg-green-500/10 text-green-700 dark:text-green-400">
                          Accepted
                        </Badge>
                      )}
                    </div>
                    <p className="text-muted-foreground text-sm">
                      {source.description}
                    </p>
                  </div>
                </div>

                <ul className="space-y-2 ml-16">
                  {source.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-start gap-2 text-sm">
                      <span className="text-secondary mt-0.5">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Card className="p-6 max-w-2xl mx-auto bg-accent/50">
            <h3 className="mb-2">Questions About Funding?</h3>
            <p className="text-muted-foreground mb-4">
              Our team is here to help you navigate payment options and maximize available resources. Contact us to discuss your specific situation.
            </p>
            <a 
              href="#contact" 
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-primary hover:underline"
            >
              Contact Our Billing Team →
            </a>
          </Card>
        </div>
      </div>
    </section>
  );
}
