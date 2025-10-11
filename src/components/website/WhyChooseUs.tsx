import { Music, Users, GraduationCap } from 'lucide-react';

export function WhyChooseUs() {
  const features = [
    {
      icon: Music,
      title: 'Evidence-Based',
      description: 'Our therapy programs are grounded in research and proven clinical techniques that deliver measurable results.',
      bgColor: 'bg-[var(--light-purple)]',
      iconColor: 'text-[var(--primary-purple)]',
    },
    {
      icon: Users,
      title: 'Personalized Approach',
      description: 'Every client receives individualized care tailored to their unique needs, goals, and abilities.',
      bgColor: 'bg-[var(--light-orange)]',
      iconColor: 'text-[var(--primary-orange)]',
    },
    {
      icon: GraduationCap,
      title: 'Expert Team',
      description: 'Our board-certified music therapists bring years of specialized training and clinical experience.',
      bgColor: 'bg-[var(--mint-green)]',
      iconColor: 'text-green-700',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-[var(--text-dark)] mb-4">
            What Makes NMTSA Different
          </h2>
          <p className="text-lg text-[var(--text-gray)]">
            Discover why families and professionals choose our neurologic music therapy services
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center space-y-4 group hover:-translate-y-2 transition-transform duration-300"
            >
              {/* Circular icon background */}
              <div className="flex justify-center">
                <div className={`${feature.bgColor} w-24 h-24 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
                  <feature.icon className={`h-12 w-12 ${feature.iconColor}`} />
                </div>
              </div>

              <h3 className="text-2xl font-semibold text-[var(--text-dark)]">
                {feature.title}
              </h3>

              <p className="text-[var(--text-gray)] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
