// models/booking.model.ts
export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export interface Booking {
  bookingId: number;
  firstName: string;
  lastName: string;
  totalPrice: number;
  depositPaid: boolean;
  timeCheckIn: string;
  timeCheckOut: string;
  additionalNeeds: string
}
