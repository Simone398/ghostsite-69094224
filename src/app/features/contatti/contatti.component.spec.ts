import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ContattiComponent } from './contatti.component';
import { ContactService } from '../../core/services/contact.service';

class ContactServiceStub {
  sendContactRequest() {
    return of({ status: 'success', referenceId: 'TEST' });
  }
}

describe('ContattiComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContattiComponent],
      providers: [{ provide: ContactService, useClass: ContactServiceStub }],
    }).compileComponents();
  });

  it('should have invalid form by default', () => {
    const fixture = TestBed.createComponent(ContattiComponent);
    const component = fixture.componentInstance;
    expect(component.form.invalid).toBeTrue();
  });

  it('should submit valid form and set success state', () => {
    const fixture = TestBed.createComponent(ContattiComponent);
    const component = fixture.componentInstance;
    component.form.setValue({
      fullName: 'Maria Rossi',
      email: 'maria@example.com',
      phone: '',
      subject: 'Separazione consensuale',
      message: 'Messaggio di prova con almeno trenta caratteri richiesti.',
      privacy: true,
      honeyPot: '',
    });

    component.submit();
    fixture.detectChanges();

    const status = (component as unknown as { status: () => string }).status();
    expect(status).toBe('success');
  });
});
