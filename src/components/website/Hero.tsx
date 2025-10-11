import { Button } from '../ui/button';
import { ArrowRight, Music, Music2, Music3, Music4 } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function Hero() {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToServices = () => {
    const element = document.querySelector('#services');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-white overflow-hidden">
      {/* Floating musical notes decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Music className="absolute top-20 left-10 h-8 w-8 text-[var(--light-purple)] opacity-40 animate-float" />
        <Music2 className="absolute top-40 right-20 h-12 w-12 text-[var(--light-orange)] opacity-30 animate-float-delayed" />
        <Music3 className="absolute bottom-32 left-1/4 h-10 w-10 text-[var(--peach)] opacity-40 animate-float" />
        <Music4 className="absolute top-1/3 right-1/3 h-6 w-6 text-[var(--mint-green)] opacity-50 animate-float-delayed" />
      </div>

      <div className="container mx-auto px-4 py-16 lg:py-24 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--light-purple)] rounded-full">
              <Music className="h-5 w-5 text-[var(--primary-purple)]" />
              <span className="text-sm font-semibold text-[var(--primary-purple)]">Evidence-Based Music Therapy</span>
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold leading-tight text-[var(--text-dark)]">
              EMPOWERING LIVES
              <span className="block text-[var(--primary-purple)] mt-2">THROUGH MUSIC THERAPY</span>
            </h1>

            <p className="text-lg lg:text-xl text-[var(--text-gray)] max-w-xl leading-relaxed">
              A leader in clinical applications and service, providing individualized neurologic music therapy to support sensorimotor, speech/language, and cognitive development.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" onClick={scrollToContact}>
                Explore Programs
              </Button>
              <Button size="lg" variant="outline" onClick={scrollToServices}>
                Learn More
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>

          {/* Image with playful overlay */}
          <div className="relative">
            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1585011565895-0e19b2877bb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHRoZXJhcHklMjBjaGlsZHJlbnxlbnwxfHx8fDE3NjAyMTQwOTV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Music therapy session"
                className="w-full h-full object-cover"
              />
              {/* Illustrated music notes overlay */}
              <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm rounded-full p-4 shadow-lg">
                <Music className="h-8 w-8 text-[var(--primary-purple)]" />
              </div>
            </div>
            {/* Decorative soft blobs */}
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-[var(--light-purple)] rounded-full blur-2xl opacity-60" />
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-[var(--light-orange)] rounded-full blur-2xl opacity-50" />
          </div>
        </div>
      </div>

      {/* CSS for animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(5deg); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 5s ease-in-out infinite;
          animation-delay: 1s;
        }
      `}</style>
    </section>
  );
}
