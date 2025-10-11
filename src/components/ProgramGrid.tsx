import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { programs } from '../lib/mockData';
import { BookOpen, Clock } from 'lucide-react';

interface ProgramGridProps {
  onProgramSelect: (programId: string) => void;
}

export function ProgramGrid({ onProgramSelect }: ProgramGridProps) {
  // Map programs to background colors
  const getCardStyle = (index: number) => {
    const styles = [
      { bg: 'bg-[var(--light-purple)]', icon: '🎵' },
      { bg: 'bg-[var(--light-orange)]', icon: '🎓' },
      { bg: 'bg-[var(--mint-green)]', icon: '📚' },
      { bg: 'bg-[var(--peach)]', icon: '🎸' },
    ];
    return styles[index % styles.length];
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {programs.map((program, index) => {
          const cardStyle = getCardStyle(index);
          return (
            <Card
              key={program.id}
              className={`overflow-hidden cursor-pointer transition-all hover:shadow-2xl hover:-translate-y-2 hover:border-[var(--primary-purple)] duration-300 ${cardStyle.bg} border-2 border-transparent`}
              onClick={() => onProgramSelect(program.id)}
            >
              {/* Program Image */}
              {program.imageUrl && (
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={program.imageUrl}
                    alt={program.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Icon overlay on image */}
                  <div className="absolute top-4 right-4 text-5xl opacity-90 drop-shadow-lg">
                    {cardStyle.icon}
                  </div>
                </div>
              )}

              {/* Program Info */}
              <div className="p-6 space-y-5">
                {/* Title and Description */}
                <div>
                  <h3 className="text-2xl font-bold text-[var(--text-dark)] mb-2">
                    {program.title}
                  </h3>
                  <p className="text-[var(--text-gray)] leading-relaxed">
                    {program.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-sm text-[var(--text-gray)]">
                  <div className="h-8 w-8 rounded-full bg-white/60 flex items-center justify-center">
                    <Clock className="h-4 w-4 text-[var(--primary-purple)]" />
                  </div>
                  <span className="font-medium">{program.facilitator}</span>
                </div>

                {/* Progress */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--text-gray)] font-medium">Progress</span>
                    <span className="text-[var(--primary-purple)] font-bold text-base">{program.progress}%</span>
                  </div>
                  <Progress value={program.progress} className="h-2.5" />
                </div>

                <button className="w-full mt-4 px-6 py-3 bg-[var(--primary-purple)] text-white rounded-full font-semibold hover:bg-[var(--primary-purple)]/90 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
                  Continue Learning →
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
