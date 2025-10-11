import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';

export function Programs() {
  const programs = [
    {
      title: 'Therapy Programs',
      description: 'Individualized Neurologic Music Therapy sessions - weekly, hour-long, one-on-one sessions',
      bgColor: 'bg-[var(--light-purple)]',
      iconBg: 'bg-[var(--primary-purple)]',
      icon: '🎵',
      details: [
        'Assessment and goal setting',
        'Standardized NMT techniques',
        'Progress monitoring',
        'Family involvement'
      ]
    },
    {
      title: 'Professional Development',
      description: 'Opportunities for therapy professionals to consult, collaborate, and engage in self-study',
      bgColor: 'bg-[var(--mint-green)]',
      iconBg: 'bg-green-600',
      icon: '🎓',
      details: [
        'Clinical supervision',
        'Peer consultation',
        'CEU opportunities',
        'Case collaboration'
      ]
    },
    {
      title: 'Community Education',
      description: 'Community education and training for persons with autism and other neurologic impairments',
      bgColor: 'bg-[var(--light-orange)]',
      iconBg: 'bg-[var(--primary-orange)]',
      icon: '👥',
      details: [
        'Family workshops',
        'Caregiver training',
        'Public awareness events',
        'Educational resources'
      ]
    },
    {
      title: 'Adapted Music Lessons',
      description: 'Specialized private music lessons integrating therapeutic supports to optimize learning',
      bgColor: 'bg-[var(--peach)]',
      iconBg: 'bg-orange-500',
      icon: '🎸',
      details: [
        'Adaptive technology',
        'Modified curriculum',
        'Therapeutic integration',
        'Performance opportunities'
      ]
    }
  ];

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="programs" className="py-20 bg-[var(--cream)]">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-[var(--text-dark)] mb-4">Our Programs</h2>
          <p className="text-lg text-[var(--text-gray)]">
            Comprehensive programs designed to meet diverse needs across the lifespan
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {programs.map((program, index) => (
            <Card key={index} className={`overflow-hidden group hover:shadow-xl hover:-translate-y-2 transition-all duration-300 ${program.bgColor} border-0`}>
              <div className="p-8 space-y-6">
                {/* Icon */}
                <div className="flex items-start gap-4">
                  <div className={`${program.iconBg} w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg`}>
                    {program.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-[var(--text-dark)] mb-2">{program.title}</h3>
                  </div>
                </div>

                <p className="text-[var(--text-gray)] leading-relaxed">
                  {program.description}
                </p>

                <ul className="space-y-3">
                  {program.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-start gap-3 text-sm">
                      <span className="text-[var(--primary-purple)] mt-0.5 font-bold">✓</span>
                      <span className="text-[var(--text-gray)]">{detail}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant="default"
                  className="w-full"
                  onClick={scrollToContact}
                >
                  Learn More
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
