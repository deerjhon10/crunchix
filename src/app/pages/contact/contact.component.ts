import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn
} from '@angular/forms';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { TranslationService } from '../../services/translation.service';

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const PHONE_FORMAT_REGEX = /^\+?[0-9\s\-().]{8,20}$/;

function requiredNonBlank(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const val = (control.value ?? '').toString().trim();
    return val.length > 0 ? null : { required: true };
  };
}

function strictEmailValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const raw = (control.value ?? '').toString();
    if (!raw.trim()) {
      return null;
    }
    if (/\s/.test(raw) || raw.includes('..') || !EMAIL_REGEX.test(raw)) {
      return { invalidEmail: true };
    }
    return null;
  };
}

function strictPhoneValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const raw = (control.value ?? '').toString().trim();
    if (!raw) {
      return null;
    }
    const digitsCount = raw.replace(/\D/g, '').length;
    if (!PHONE_FORMAT_REGEX.test(raw) || digitsCount < 8 || digitsCount > 15) {
      return { invalidPhone: true };
    }
    return null;
  };
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NavBarComponent, FooterComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  // =========================================================================
  // CONFIGURATION TEST / PRODUCTION (Switch)
  // true  = Mode Test
  // false = Mode Prod (Contact.amdalfood@gmail.com / 0033773173572)
  // =========================================================================
  readonly IS_TEST_MODE = true;

  readonly CONTACT_CONFIG = {
    email: {
      test: 'sektaoui.elmehdi@gmail.com',
      prod: 'Contact.amdalfood@gmail.com'
    },
    phone: {
      test: '0033699946542',
      prod: '0033773173572'
    }
  };

  readonly publicPhoneDisplay = '+33 7 73 17 35 72';
  readonly publicPhoneHref = 'tel:+33773173572';
  readonly publicGmail = 'Contact.amdalfood@gmail.com';
  readonly publicServiceEmail = 'customerservice@amdalfood.com';

  contactForm: FormGroup;
  isSubmitting = false;
  isSubmitted = false;
  showFormAlert = false;

  constructor(
    private fb: FormBuilder,
    public t: TranslationService
  ) {
    this.contactForm = this.fb.group({
      name: ['', [requiredNonBlank()]],
      company: ['', [requiredNonBlank()]],
      email: ['', [requiredNonBlank(), strictEmailValidator()]],
      phone: ['', [requiredNonBlank(), strictPhoneValidator()]],
      message: ['', [requiredNonBlank()]]
    });
  }

  get targetEmail(): string {
    return this.IS_TEST_MODE
      ? this.CONTACT_CONFIG.email.test
      : this.CONTACT_CONFIG.email.prod;
  }

  get targetWhatsApp(): string {
    const rawPhone = this.IS_TEST_MODE
      ? this.CONTACT_CONFIG.phone.test
      : this.CONTACT_CONFIG.phone.prod;
    return rawPhone.replace(/^00/, '').replace(/^\+/, '').replace(/\s+/g, '');
  }

  get directWhatsAppHref(): string {
    return `https://wa.me/${this.targetWhatsApp}`;
  }

  isFieldInvalid(fieldName: string): boolean {
    const ctrl = this.contactForm.get(fieldName);
    return !!ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched);
  }

  isFieldValid(fieldName: string): boolean {
    const ctrl = this.contactForm.get(fieldName);
    return !!ctrl && ctrl.valid && (ctrl.dirty || ctrl.touched);
  }

  getFieldError(fieldName: string): string {
    const ctrl = this.contactForm.get(fieldName);
    if (!ctrl || !ctrl.errors || !(ctrl.dirty || ctrl.touched)) {
      return '';
    }
    if (ctrl.errors['required']) {
      return this.t.translate('contact.form.err_field_required');
    }
    if (ctrl.errors['invalidEmail']) {
      return this.t.translate('contact.form.err_email');
    }
    if (ctrl.errors['invalidPhone']) {
      return this.t.translate('contact.form.err_phone');
    }
    return '';
  }

  onEmailInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const cleaned = input.value.replace(/\s+/g, '');
    if (cleaned !== input.value) {
      input.value = cleaned;
      this.contactForm.get('email')?.setValue(cleaned);
    }
  }

  onPhoneKeyDown(event: KeyboardEvent): void {
    const allowedControlKeys = [
      'Backspace', 'Delete', 'Tab', 'Escape', 'Enter',
      'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'
    ];
    if (allowedControlKeys.includes(event.key) || event.ctrlKey || event.metaKey) {
      return;
    }

    const input = event.target as HTMLInputElement;
    if (event.key === '+') {
      const selStart = input.selectionStart ?? 0;
      if (selStart !== 0 || input.value.includes('+')) {
        event.preventDefault();
      }
      return;
    }

    if (!/^[0-9\s\-().]$/.test(event.key)) {
      event.preventDefault();
    }
  }

  onPhoneInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    let cleaned = input.value.replace(/[^0-9+\s\-().]/g, '');
    const hasLeadingPlus = cleaned.startsWith('+');
    cleaned = cleaned.replace(/\+/g, '');
    if (hasLeadingPlus) {
      cleaned = '+' + cleaned;
    }
    if (cleaned !== input.value) {
      input.value = cleaned;
      this.contactForm.get('phone')?.setValue(cleaned);
    }
  }

  async onSubmit(): Promise<void> {
    this.showFormAlert = false;

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.showFormAlert = true;
      return;
    }

    this.isSubmitting = true;
    const lang = this.t.getLanguage();
    const { name, company, email, phone, message } = this.contactForm.value;
    const cleanName = (name ?? '').trim();
    const cleanCompany = (company ?? '').trim();
    const cleanEmail = (email ?? '').trim();
    const cleanPhone = (phone ?? '').trim();
    const cleanMessage = (message ?? '').trim();

    try {
      await fetch(`https://formsubmit.co/ajax/${this.targetEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          _subject: `AMDAL FOOD B2B (${lang.toUpperCase()}) - ${cleanCompany}`,
          Nom: cleanName,
          Societe: cleanCompany,
          Email: cleanEmail,
          Telephone: cleanPhone,
          Message: cleanMessage
        })
      });
    } catch (e) {
      console.warn('Email delivery failed, opening WhatsApp fallback.', e);
    }

    const waLabels =
      lang === 'de'
        ? { title: '*Neue B2B-Anfrage - AMDAL FOOD*', name: 'Name', company: 'Unternehmen', email: 'E-Mail', phone: 'Telefon', message: 'Nachricht' }
        : lang === 'en'
        ? { title: '*New B2B Inquiry - AMDAL FOOD*', name: 'Name', company: 'Company', email: 'Email', phone: 'Phone', message: 'Message' }
        : { title: '*Nouvelle demande - AMDAL FOOD*', name: 'Nom', company: 'Société', email: 'Email', phone: 'Téléphone', message: 'Message' };

    const waText =
      `${waLabels.title}\n\n` +
      `*${waLabels.name} :* ${cleanName}\n` +
      `*${waLabels.company} :* ${cleanCompany}\n` +
      `*${waLabels.email} :* ${cleanEmail}\n` +
      `*${waLabels.phone} :* ${cleanPhone}\n\n` +
      `*${waLabels.message} :*\n${cleanMessage}`;

    window.open(`https://wa.me/${this.targetWhatsApp}?text=${encodeURIComponent(waText)}`, '_blank');

    this.isSubmitting = false;
    this.isSubmitted = true;
  }

  resetForm(): void {
    this.contactForm.reset({
      name: '',
      company: '',
      email: '',
      phone: '',
      message: ''
    });
    this.showFormAlert = false;
    this.isSubmitted = false;
  }
}
