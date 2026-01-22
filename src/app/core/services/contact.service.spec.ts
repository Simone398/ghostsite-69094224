import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { ContactService } from './contact.service';

describe('ContactService', () => {
  it('should emit success response', async () => {
    TestBed.configureTestingModule({
      providers: [ContactService],
    });
    const service = TestBed.inject(ContactService);

    const response = await firstValueFrom(
      service.sendContactRequest(
        {
          fullName: 'Mario Rossi',
          email: 'mario@example.com',
          subject: 'Test',
          message: 'Messaggio di prova con abbastanza caratteri.',
          privacyAccepted: true,
          honeyPot: '',
        },
        { delayMs: 0 },
      ),
    );

    expect(response.status).toBe('success');
  });
});
