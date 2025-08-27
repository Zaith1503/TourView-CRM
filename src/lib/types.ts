export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  travelHistory: { tourName: string; date: string }[];
  preferences: string[];
  notes: string;
};

export type Tour = {
  id: string;
  name: string;
  location: string;
  description: string;
  price: number;
  capacity: number;
  schedule: string;
  image: string;
  dataAiHint: string;
};

export type Booking = {
  id: string;
  customerId: string;
  tourId: string;
  bookingDate: Date;
  status: 'Confirmed' | 'Pending' | 'Canceled';
};

export type PQR = {
  id: string;
  customerId: string;
  tourId: string;
  date: Date;
  subject: string;
  comment: string;
  rating: number;
};
