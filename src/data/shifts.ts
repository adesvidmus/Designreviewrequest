export interface Shift {
  id: number;
  title: string;
  time: string;
  location: string;
  status: 'available' | 'booked';
}

export const shifts: Shift[] = [
  {
    id: 1,
    title: 'Morning Shift',
    time: '08:00 - 16:00',
    location: 'Main Hospital',
    status: 'available',
  },
  {
    id: 2,
    title: 'Evening Shift',
    time: '16:00 - 24:00',
    location: 'Main Hospital',
    status: 'available',
  },
  {
    id: 3,
    title: 'Night Shift',
    time: '00:00 - 08:00',
    location: 'Main Hospital',
    status: 'available',
  },
  {
    id: 4,
    title: 'Morning Shift',
    time: '08:00 - 16:00',
    location: 'Downtown Clinic',
    status: 'available',
  },
  {
    id: 5,
    title: 'Evening Shift',
    time: '16:00 - 24:00',
    location: 'Downtown Clinic',
    status: 'booked',
  },
];
