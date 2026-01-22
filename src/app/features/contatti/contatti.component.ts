import { NgFor, NgIf } from '@angular/common';
import { Component, ElementRef, ViewChild, signal } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ContactService } from '../../core/services/contact.service';
import { ContactFormPayload } from '../../core/models/contact-form.model';
import { SITE_INFO } from '../../core/data/site-info';
import { ContactCardComponent } from '../../shared/components/contact-card/contact-card.component';
import { LoadingSpinnerComponent } from '../../shared/components/loading-spinner/loading-spinner.component';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

type ContactFormGroup = FormGroup<{
  fullName: FormControl<string>;
  email: FormControl<string>;
  phone: FormControl<string>;
  subject: FormControl<string>;
  message: FormControl<string>;
  privacy: FormControl<boolean>;
  honeyPot: FormControl<string>;
}>;

const optionalPattern = (pattern: RegExp) => {
  return (control: AbstractControl<string>) => {
    if (!control.value) {
      return null;
    }
    return pattern.test(control.value) ? null : { pattern: true };
  };
};

@Component({
  selector: 'app-contatti',
  standalone: true,
  imports: [
    NgIf,
    NgFor,
    RouterLink,
    ReactiveFormsModule,
    ContactCardComponent,
    LoadingSpinnerComponent,
    SectionHeaderComponent,
  ],
  templateUrl: './contatti.component.html',
  styleUrl: './contatti.component.scss',
})
export class ContattiComponent {
  @ViewChild('responseRef') responseRef?: ElementRef<HTMLDivElement>;

  protected readonly siteInfo = SITE_INFO;
  protected readonly status = signal<'idle' | 'loading' | 'success' | 'error'>('idle');
  protected readonly errorMessage = signal<string | null>(null);

  protected readonly subjects = [
    'Separazione consensuale',
    'Separazione giudiziale',
    'Divorzio',
    'Affidamento figli',
    'Assegno di mantenimento',
    'Unioni civili',
    'Altro',
  ];

  protected readonly form: ContactFormGroup = new FormGroup({
    fullName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    phone: new FormControl('', {
      nonNullable: true,
      validators: [optionalPattern(/^[+]?[\d\s().-]{7,}$/)],
    }),
    subject: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    message: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(30)],
    }),
    privacy: new FormControl(false, {
      nonNullable: true,
      validators: [Validators.requiredTrue],
    }),
    honeyPot: new FormControl('', { nonNullable: true }),
  });

  constructor(private readonly contactService: ContactService) {}

  isInvalid(controlName: keyof ContactFormGroup['controls']): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.dirty || control.touched);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload: ContactFormPayload = {
      fullName: this.form.controls.fullName.value,
      email: this.form.controls.email.value,
      phone: this.form.controls.phone.value || undefined,
      subject: this.form.controls.subject.value,
      message: this.form.controls.message.value,
      privacyAccepted: this.form.controls.privacy.value,
      honeyPot: this.form.controls.honeyPot.value,
    };

    this.status.set('loading');
    this.errorMessage.set(null);

    this.contactService.sendContactRequest(payload).subscribe({
      next: () => {
        this.status.set('success');
        this.form.reset({
          fullName: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          privacy: false,
          honeyPot: '',
        });
        this.responseRef?.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
      error: () => {
        this.status.set('error');
        this.errorMessage.set(
          'Non è stato possibile inviare la richiesta. Riprova tra qualche minuto.',
        );
        this.responseRef?.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
    });
  }
}
