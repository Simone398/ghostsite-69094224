import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ContactService } from './contact.service';

describe('ContactService', () => {
  it('should emit success response', fakeAsync(() => {
    TestBed.configureTestingModule({
      providers: [ContactService],
    });
    const service = TestBed.inject(ContactService);

    let responseStatus = '';
    service
      .sendContactRequest({
        fullName: 'Mario Rossi',
        email: 'mario@example.com',
        subject: 'Test',
        message: 'Messaggio di prova con abbastanza caratteri.',
        privacyAccepted: true,
        honeyPot: '',
      })
      .subscribe((response) => {
        responseStatus = response.status;
      });

    tick(1200);
    expect(responseStatus).toBe('success');
  }));
});
