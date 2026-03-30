import { Sun, SunMoon, Calendar, CalendarDays, Layers, Star, Clock, CheckCircle, Trash2} from 'lucide-react';

export const sidebarItems = [
  {
    link: "all",
    icon: Layers
  }, 
  {
    link: "today",
    icon: Sun
  },
  {
    link: "tomorrow",
    icon: SunMoon
  },
  {
    link: "week",
    icon: Calendar
  },
  {
    link: "calendar",
    icon: CalendarDays
  },
  { link: 'trash', 
    icon: Trash2 
  }
];

export const filterItems = [
  {
    link: "important", 
    icon: Star
  },     
  {
    link: "scheduled", 
    icon: Clock
  }, 
  {
    link: "completed", 
    icon: CheckCircle
  }, 
]