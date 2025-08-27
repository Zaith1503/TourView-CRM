import type { Customer, Tour, Booking, PQR } from './types';
import type { NotificationEvent } from '@/ai/flows/notification-flow';

export const customers: Customer[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', phone: '123-456-7890', avatar: 'https://i.pravatar.cc/40?u=1', travelHistory: [{ tourName: 'Mountain Hike', date: '2023-05-20' }], preferences: ['Hiking', 'Photography'], notes: 'Interested in advanced hiking tours.' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', phone: '234-567-8901', avatar: 'https://i.pravatar.cc/40?u=2', travelHistory: [{ tourName: 'City Lights Tour', date: '2023-08-15' }], preferences: ['City Tours', 'Food'], notes: 'Has a nut allergy.' },
  { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', phone: '345-678-9012', avatar: 'https://i.pravatar.cc/40?u=3', travelHistory: [], preferences: ['Museums', 'History'], notes: '' },
  { id: '4', name: 'Diana Prince', email: 'diana@example.com', phone: '456-789-0123', avatar: 'https://i.pravatar.cc/40?u=4', travelHistory: [{ tourName: 'Coastal Kayaking', date: '2023-07-10' }, { tourName: 'City Lights Tour', date: '2022-11-22' }], preferences: ['Adventure', 'Water Sports'], notes: 'Experienced kayaker.' },
  { id: '5', name: 'Ethan Hunt', email: 'ethan@example.com', phone: '567-890-1234', avatar: 'https://i.pravatar.cc/40?u=5', travelHistory: [], preferences: ['Extreme Sports', 'Sightseeing'], notes: 'Asks a lot of questions about safety protocols.' },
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

export const pqr: PQR[] = [
    { id: 'pqr-1', customerId: '1', tourId: 'tour-1', date: new Date('2024-08-11'), subject: 'Amazing Experience!', comment: 'The mountain hike was breathtaking. Our guide was fantastic and very knowledgeable. Highly recommend!', rating: 5 },
    { id: 'pqr-2', customerId: '2', tourId: 'tour-2', date: new Date('2024-08-13'), subject: 'A bit disorganized', comment: 'The city tour felt a bit rushed and the group was too large. The sights were great, but the logistics could be improved.', rating: 3 },
    { id: 'pqr-3', customerId: '4', tourId: 'tour-3', date: new Date('2024-08-16'), subject: 'Inquiry about equipment', comment: 'Are the kayaks suitable for beginners? I have a booking pending and wanted to confirm before it gets confirmed.', rating: 4 },
];

// Helper to generate simulated events for notifications
export const getSimulatedEvents = (): NotificationEvent[] => {
    const events: NotificationEvent[] = [];

    // Check for a recent high-rated review
    const highRatedReview = pqr.find(p => p.rating === 5);
    if (highRatedReview) {
        const customer = customers.find(c => c.id === highRatedReview.customerId);
        const tour = tours.find(t => t.id === highRatedReview.tourId);
        events.push({
            type: 'NEW_REVIEW',
            data: {
                customerName: customer?.name || 'A customer',
                tourName: tour?.name || 'a tour',
                rating: highRatedReview.rating,
            }
        });
    }

    // Check for a high-value booking
    const expensiveBooking = bookings.find(b => {
        const tour = tours.find(t => t.id === b.tourId);
        return tour && tour.price > 100 && b.status === 'Confirmed';
    });
    if (expensiveBooking) {
        const customer = customers.find(c => c.id === expensiveBooking.customerId);
        const tour = tours.find(t => t.id === expensiveBooking.tourId);
        events.push({
            type: 'HIGH_VALUE_BOOKING',
            data: {
                customerName: customer?.name,
                tourName: tour?.name,
                price: tour?.price
            }
        });
    }

    // Check if a tour is almost full
    const tourToCheck = tours[2]; // Coastal Kayaking
    const bookingsForTour = bookings.filter(b => b.tourId === tourToCheck.id && b.status !== 'Canceled').length;
    const capacity = tourToCheck.capacity;
    if (bookingsForTour / capacity >= 0.8) { // 80% capacity or more
        events.push({
            type: 'TOUR_ALMOST_FULL',
            data: {
                tourName: tourToCheck.name,
                occupancy: `${Math.round((bookingsForTour / capacity) * 100)}%`
            }
        });
    }

    return events;
}
