import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Clock,
  Video,
  Users,
  BookOpen
} from 'lucide-react';

interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  time: string;
  type: 'live-session' | 'webinar' | 'study-group' | 'deadline';
  instructor?: string;
  color: string;
}

const mockEvents: CalendarEvent[] = [
  {
    id: '1',
    title: 'Live Q&A: Trigger Point Therapy',
    date: new Date(2024, 9, 15),
    time: '2:00 PM EST',
    type: 'live-session',
    instructor: 'Dr. Sarah Mitchell',
    color: 'bg-blue-500'
  },
  {
    id: '2',
    title: 'Advanced NMT Webinar',
    date: new Date(2024, 9, 18),
    time: '6:00 PM EST',
    type: 'webinar',
    instructor: 'James Richardson',
    color: 'bg-purple-500'
  },
  {
    id: '3',
    title: 'Study Group: Lower Back Pain',
    date: new Date(2024, 9, 20),
    time: '7:00 PM EST',
    type: 'study-group',
    color: 'bg-green-500'
  },
  {
    id: '4',
    title: 'Course Assignment Due',
    date: new Date(2024, 9, 22),
    time: '11:59 PM EST',
    type: 'deadline',
    color: 'bg-red-500'
  },
  {
    id: '5',
    title: 'CE Credit Certification Exam',
    date: new Date(2024, 9, 25),
    time: '10:00 AM EST',
    type: 'deadline',
    color: 'bg-orange-500'
  },
  {
    id: '6',
    title: 'Monthly Community Meetup',
    date: new Date(2024, 9, 28),
    time: '5:00 PM EST',
    type: 'study-group',
    color: 'bg-indigo-500'
  }
];

export function Calendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date(2024, 9, 1)); // October 2024

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek };
  };

  const getEventsForDay = (day: number) => {
    return mockEvents.filter(event => {
      return event.date.getDate() === day &&
             event.date.getMonth() === currentMonth.getMonth() &&
             event.date.getFullYear() === currentMonth.getFullYear();
    });
  };

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentMonth);
  const today = new Date();
  const isCurrentMonth = today.getMonth() === currentMonth.getMonth() &&
                        today.getFullYear() === currentMonth.getFullYear();

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'live-session':
        return Video;
      case 'webinar':
        return BookOpen;
      case 'study-group':
        return Users;
      case 'deadline':
        return Clock;
      default:
        return CalendarIcon;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Course Calendar</h1>
        <p className="text-muted-foreground">
          Schedule and upcoming events for your learning journey
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <Card className="p-6 lg:col-span-2">
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">
              {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={previousMonth}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={nextMonth}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Days of Week */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center text-sm font-semibold text-muted-foreground py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2">
            {/* Empty cells for days before month starts */}
            {Array.from({ length: startingDayOfWeek }).map((_, index) => (
              <div key={`empty-${index}`} className="aspect-square" />
            ))}

            {/* Days of month */}
            {Array.from({ length: daysInMonth }).map((_, index) => {
              const day = index + 1;
              const eventsForDay = getEventsForDay(day);
              const isToday = isCurrentMonth && today.getDate() === day;

              return (
                <div
                  key={day}
                  className={`aspect-square p-2 border rounded-lg relative transition-all cursor-pointer hover:border-purple-300 ${
                    isToday
                      ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                      : 'border-border'
                  }`}
                >
                  <div className={`text-sm font-semibold ${
                    isToday ? 'text-purple-600 dark:text-purple-400' : ''
                  }`}>
                    {day}
                  </div>
                  {eventsForDay.length > 0 && (
                    <div className="mt-1 space-y-1">
                      {eventsForDay.slice(0, 2).map(event => (
                        <div
                          key={event.id}
                          className={`${event.color} h-1.5 rounded-full`}
                        />
                      ))}
                      {eventsForDay.length > 2 && (
                        <div className="text-xs text-muted-foreground">
                          +{eventsForDay.length - 2}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Card>

        {/* Upcoming Events Sidebar */}
        <Card className="p-6 lg:col-span-1">
          <h3 className="font-semibold mb-4">Upcoming Events</h3>
          <div className="space-y-3">
            {mockEvents.map(event => {
              const Icon = getEventIcon(event.type);
              const isPast = event.date < today;

              return (
                <div
                  key={event.id}
                  className={`p-3 rounded-lg border transition-all ${
                    isPast
                      ? 'opacity-50 border-border'
                      : 'border-border hover:border-purple-300 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`h-10 w-10 ${event.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm line-clamp-2 mb-1">
                        {event.title}
                      </h4>
                      <div className="text-xs text-muted-foreground space-y-1">
                        <div className="flex items-center gap-1">
                          <CalendarIcon className="h-3 w-3" />
                          <span>
                            {event.date.toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric'
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>{event.time}</span>
                        </div>
                        {event.instructor && (
                          <div className="text-xs font-medium text-purple-600 dark:text-purple-400 mt-1">
                            {event.instructor}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  {!isPast && (
                    <Button size="sm" className="w-full mt-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
                      {event.type === 'deadline' ? 'View Details' : 'Register'}
                    </Button>
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Event Type Legend */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4">Event Types</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 bg-blue-500 rounded-full" />
            <span className="text-sm">Live Sessions</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 bg-purple-500 rounded-full" />
            <span className="text-sm">Webinars</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 bg-green-500 rounded-full" />
            <span className="text-sm">Study Groups</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 bg-red-500 rounded-full" />
            <span className="text-sm">Deadlines</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
