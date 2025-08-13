export interface Appointment {
  id: string;
  title: string;
  date: string;
  time: string;
  duration: number;
  client: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  avatarUrl: string;
}

export interface StatData {
  id: number;
  label: string;
  value: number;
  change: number;
  icon: string;
  color: string;
}

export interface ChartData {
  day: string;
  appointments: number;
}

export const upcomingAppointments: Appointment[] = [
  {
    id: '1',
    title: 'Réunion projet SaaS',
    date: '15 août 2025',
    time: '10:00',
    duration: 45,
    client: 'Marie Dupont',
    status: 'upcoming',
    avatarUrl: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    id: '2',
    title: 'Présentation MVP',
    date: '15 août 2025',
    time: '14:30',
    duration: 60,
    client: 'Thomas Bernard',
    status: 'upcoming',
    avatarUrl: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    id: '3',
    title: 'Feedback client',
    date: '16 août 2025',
    time: '11:15',
    duration: 30,
    client: 'Sophie Martin',
    status: 'upcoming',
    avatarUrl: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    id: '4',
    title: 'Démo technique',
    date: '17 août 2025',
    time: '15:00',
    duration: 45,
    client: 'Lucas Petit',
    status: 'upcoming',
    avatarUrl: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
];

export const statsData: StatData[] = [
  {
    id: 1,
    label: 'Rendez-vous programmés',
    value: 156,
    change: 12,
    icon: 'calendar',
    color: '#007BFF',
  },
  {
    id: 2,
    label: 'Taux de présence',
    value: 94,
    change: 3,
    icon: 'check',
    color: '#40E0D0',
  },
  {
    id: 3,
    label: 'Nouveaux clients',
    value: 28,
    change: -5,
    icon: 'user',
    color: '#7B1FA2',
  },
  {
    id: 4,
    label: 'Temps moyen (min)',
    value: 42,
    change: 7,
    icon: 'clock',
    color: '#92FE9D',
  },
];

export const chartData: ChartData[] = [
  { day: 'Lun', appointments: 24 },
  { day: 'Mar', appointments: 18 },
  { day: 'Mer', appointments: 30 },
  { day: 'Jeu', appointments: 22 },
  { day: 'Ven', appointments: 28 },
  { day: 'Sam', appointments: 15 },
  { day: 'Dim', appointments: 8 },
];

export const availabilityTimeSlots = [
  { id: 1, day: 'Lundi', start: '09:00', end: '17:00' },
  { id: 2, day: 'Mardi', start: '09:00', end: '17:00' },
  { id: 3, day: 'Mercredi', start: '09:00', end: '17:00' },
  { id: 4, day: 'Jeudi', start: '09:00', end: '17:00' },
  { id: 5, day: 'Vendredi', start: '09:00', end: '17:00' },
];

export const teamMembers = [
  { 
    id: 1, 
    name: 'Émilie Laurent', 
    role: 'Chef de Projet',
    avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  { 
    id: 2, 
    name: 'Alexandre Dubois', 
    role: 'Développeur Frontend',
    avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  { 
    id: 3, 
    name: 'Julie Moreau', 
    role: 'Designer UX/UI',
    avatar: 'https://images.pexels.com/photos/773371/pexels-photo-773371.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  { 
    id: 4, 
    name: 'Nicolas Leroy', 
    role: 'Développeur Backend',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
];
