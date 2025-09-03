import { inject, Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Booking, BookingStatus } from './models/booking.model';
import { HttpClient } from '@angular/common/http';

// helper to create ISO date strings
const addDays = (d: Date, days: number) => {
    const n = new Date(d);
    n.setDate(n.getDate() + days);
    return n.toISOString();
};

@Injectable({ providedIn: 'root' })
export class HomeService {
    // In real app, replace with HttpClient
    private http = inject(HttpClient);
    private API = 'https://restful-booker.herokuapp.com/auth';

    getById(id: number): Observable<Booking> {
        return this.http.get<Booking>(`${this.API}/${id}`);
    }

    add(data: any): Observable<Booking> {
    return this.http.post<Booking>(this.API, data);
  }

  update(id: number, data: any): Observable<Booking> {
    return this.http.put<Booking>(`${this.API}/${id}`, data);
  }
}
