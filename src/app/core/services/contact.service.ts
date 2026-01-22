import { Injectable } from '@angular/core';
import { Observable, of, throwError, timer } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import { ContactFormPayload, ContactResponse } from '../models/contact-form.model';

@Injectable({ providedIn: 'root' })
export class ContactService {
  sendContactRequest(
    payload: ContactFormPayload,
    options?: { forceError?: boolean; delayMs?: number },
  ): Observable<ContactResponse> {
    if (payload.honeyPot && payload.honeyPot.trim().length > 0) {
      return throwError(() => new Error('Spam detected'));
    }

    return timer(options?.delayMs ?? 1200).pipe(
      switchMap(() =>
        options?.forceError ? throwError(() => new Error('Simulated error')) : of(payload),
      ),
      map(() => ({
        status: 'success' as const,
        referenceId: `SL-${Date.now()}`,
      })),
    );
  }
}
