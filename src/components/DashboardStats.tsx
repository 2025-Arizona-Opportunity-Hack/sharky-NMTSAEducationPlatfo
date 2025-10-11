import { BookOpen, CheckCircle, Clock } from 'lucide-react';
import { Card } from './ui/card';

export function DashboardStats() {
  const stats = [
    {
      icon: BookOpen,
      count: 4,
      label: 'Assigned',
      bgColor: 'bg-[var(--light-purple)]',
      iconColor: 'text-[var(--primary-purple)]',
    },
    {
      icon: CheckCircle,
      count: 1,
      label: 'Completed',
      bgColor: 'bg-[var(--mint-green)]',
      iconColor: 'text-green-600',
    },
    {
      icon: Clock,
      count: 3,
      label: 'In Progress',
      bgColor: 'bg-[var(--soft-yellow)]',
      iconColor: 'text-yellow-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {stats.map((stat, index) => (
        <Card
          key={index}
          className={`${stat.bgColor} border-0 overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
        >
          <div className="p-6 flex items-center gap-4">
            {/* Circular Icon Background */}
            <div className={`w-16 h-16 rounded-full bg-white/70 flex items-center justify-center shadow-md`}>
              <stat.icon className={`h-8 w-8 ${stat.iconColor}`} />
            </div>

            {/* Stats */}
            <div>
              <div className="text-4xl font-bold text-[var(--text-dark)] mb-1">
                {stat.count}
              </div>
              <div className="text-sm font-medium text-[var(--text-gray)]">
                {stat.label}
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
