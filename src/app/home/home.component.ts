import { ChangeDetectorRef, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Booking } from './models/booking.model';
import { HomeService } from './home.service';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  status: 'list' | 'add' | 'update' | 'detail' = 'list';
  loading = signal(false);

  bookingId: number | null = null;

  private sp = inject(HomeService);
  private cdr = inject(ChangeDetectorRef);
  private fb = inject(FormBuilder);

  form = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', [Validators.required]],
    totalPrice: [0, Validators.required],
    depositPaid: [false, Validators.required],
    timeCheckIn: ['', Validators.required],
    timeCheckOut: ['', Validators.required],
    additionalNeeds: ['', Validators.required],
  });

  addAndUpdate(bookingId: any) {
    if (bookingId === null) {
      this.status = 'add';
      this.bookingId = null;
    } else {
      this.status = 'update';
      this.bookingId = bookingId;
      this.getData(bookingId);
    }

    this.cdr.markForCheck();
  }

  detail(bookingId: number) {
    this.status = 'detail';
    this.getData(bookingId);
  }

  getData(bookingId: number) {
    this.sp.getById(bookingId).subscribe(data => {
      this.form.patchValue(data);
      this.loading.set(false);
      this.cdr.markForCheck();
    })
  }

  back() {
    this.status = 'list';
    this.cdr.markForCheck();
  }



  onSubmit() {
    if (this.form.invalid) return;
    this.loading.set(true);

    if (this.bookingId) {
      this.sp.update(this.bookingId, this.form.value).subscribe({
        next: () => {
          this.loading.set(false);
          this.status = 'list';
          this.cdr.markForCheck();
        },
        error: () => this.loading.set(false)
      });
    } else {
      // add new
      this.sp.add(this.form.value).subscribe({
        next: () => {
          this.loading.set(false);
          this.status = 'list';
          this.cdr.markForCheck();
        },
        error: () => this.loading.set(false)
      });
    }
  }
}
