import type { Customer, Tour, Booking } from './types';

export const customers: Customer[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', phone: '123-456-7890', avatar: '/avatars/01.png', travelHistory: [{ tourName: 'Mountain Hike', date: '2023-05-20' }], preferences: ['Hiking', 'Photography'], notes: 'Interested in advanced hiking tours.' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', phone: '234-567-8901', avatar: '/avatars/02.png', travelHistory: [{ tourName: 'City Lights Tour', date: '2023-08-15' }], preferences: ['City Tours', 'Food'], notes: 'Has a nut allergy.' },
  { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', phone: '345-678-9012', avatar: '/avatars/03.png', travelHistory: [], preferences: ['Museums', 'History'], notes: '' },
  { id: '4', name: 'Diana Prince', email: 'diana@example.com', phone: '456-789-0123', avatar: '/avatars/04.png', travelHistory: [{ tourName: 'Coastal Kayaking', date: '2023-07-10' }, { tourName: 'City Lights Tour', date: '2022-11-22' }], preferences: ['Adventure', 'Water Sports'], notes: 'Experienced kayaker.' },
  { id: '5', name: 'Ethan Hunt', email: 'ethan@example.com', phone: '567-890-1234', avatar: '/avatars/05.png', travelHistory: [], preferences: ['Extreme Sports', 'Sightseeing'], notes: 'Asks a lot of questions about safety protocols.' },
];

export const tours: Tour[] = [
  { id: 'tour-1', name: 'Mountain Adventure', location: 'Alpine Peaks', description: 'A challenging hike through scenic mountain trails.', price: 150, capacity: 15, schedule: 'Daily at 8:00 AM', image: 'https://picsum.photos/600/400', dataAiHint: 'mountain landscape' },
  { id: 'tour-2', name: 'City Lights Exploration', location: 'Metropolis Downtown', description: 'Discover the vibrant nightlife and iconic landmarks of the city.', price: 75, capacity: 30, schedule: 'Fri, Sat at 7:00 PM', image: 'https://picsum.photos/600/400', dataAiHint: 'city night' },
  { id: 'tour-3', name: 'Coastal Kayaking', location: 'Azure Bay', description: 'Paddle along the beautiful coastline and explore hidden coves.', price: 120, capacity: 12, schedule: 'Tue, Thu, Sat at 10:00 AM', image: 'https://picsum.photos/600/400', dataAiHint: 'kayak coast' },
  { id: 'tour-4', name: 'Historical Walking Tour', location: 'Old Town', description: 'Step back in time and learn about the rich history of the area.', price: 60, capacity: 25, schedule: 'Daily at 11:00 AM and 2:00 PM', image: 'https://picsum.photos/600/400', dataAiHint: 'historic street' },
];

export const bookings: Booking[] = [
  { id: 'booking-1', customerId: '1', tourId: 'tour-1', bookingDate: new Date('2024-08-10'), status: 'Confirmed' },
  { id: 'booking-2', customerId: '2', tourId: 'tour-2', bookingDate: new Date('2024-08-12'), status: 'Confirmed' },
  { id: 'booking-3', customerId: '4', tourId: 'tour-3', bookingDate: new Date('2024-08-15'), status: 'Pending' },
  { id: 'booking-4', customerId: '1', tourId: 'tour-4', bookingDate: new Date('2024-09-01'), status: 'Confirmed' },
  { id: 'booking-5', customerId: '3', tourId: 'tour-4', bookingDate: new Date('2024-09-01'), status: 'Canceled' },
  { id: 'booking-6', customerId: '5', tourId: 'tour-1', bookingDate: new Date('2024-09-05'), status: 'Pending' },
];
