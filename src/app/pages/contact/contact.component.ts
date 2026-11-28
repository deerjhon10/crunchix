import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, NavBarComponent, FooterComponent],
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

  formData = {
    name: '',
    company: '',
    country: 'France',
    activity: '',
    email: '',
    dialCode: '+33',
    phone: '',
    message: ''
  };

  isSubmitting = false;
  submitSuccess = false;
  errorMessage = '';

  constructor(public t: TranslationService) {}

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

  async onSubmit(): Promise<void> {
    this.errorMessage = '';
    this.submitSuccess = false;

    const lang = this.t.getLanguage();

    if (
      !this.formData.name.trim() ||
      !this.formData.company.trim() ||
      !this.formData.country.trim() ||
      !this.formData.message.trim()
    ) {
      this.errorMessage = this.t.translate('contact.form.err_required');
      return;
    }

    if (!this.formData.email.trim() && !this.formData.phone.trim()) {
      this.errorMessage = this.t.translate('contact.form.err_contact');
      return;
    }

    this.isSubmitting = true;
    const fullPhone = this.formData.phone.trim()
      ? `${this.formData.dialCode} ${this.formData.phone.trim()}`
      : '-';

    try {
      await fetch(`https://formsubmit.co/ajax/${this.targetEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          _subject: `AMDAL FOOD B2B (${lang.toUpperCase()}) - ${this.formData.company}`,
          Nom: this.formData.name,
          Entreprise: this.formData.company,
          Pays: this.formData.country,
          Activite: this.formData.activity || '-',
          Email: this.formData.email || '-',
          Telephone: fullPhone,
          Message: this.formData.message
        })
      });
    } catch (e) {
      console.warn('Email delivery failed, opening WhatsApp fallback.', e);
    }

    const waLabels =
      lang === 'de'
        ? {
            title: '*Neue B2B-Anfrage - AMDAL FOOD*',
            name: 'Name',
            company: 'Unternehmen',
            country: 'Land',
            activity: 'Tätigkeit',
            email: 'E-Mail',
            phone: 'Telefon',
            message: 'Nachricht'
          }
        : lang === 'en'
        ? {
            title: '*New B2B Inquiry - AMDAL FOOD*',
            name: 'Name',
            company: 'Company',
            country: 'Country',
            activity: 'Activity',
            email: 'Email',
            phone: 'Phone',
            message: 'Message'
          }
        : lang === 'ar'
        ? {
            title: '*طلب تجاري جديد - AMDAL FOOD*',
            name: 'الاسم',
            company: 'الشركة',
            country: 'الدولة',
            activity: 'النشاط',
            email: 'البريد الإلكتروني',
            phone: 'الهاتف',
            message: 'الرسالة'
          }
        : {
            title: '*Nouvelle demande - AMDAL FOOD*',
            name: 'Nom',
            company: 'Entreprise',
            country: 'Pays',
            activity: 'Activité',
            email: 'Email',
            phone: 'Téléphone',
            message: 'Message'
          };

    const waText =
      `${waLabels.title}\n\n` +
      `*${waLabels.name} :* ${this.formData.name}\n` +
      `*${waLabels.company} :* ${this.formData.company}\n` +
      `*${waLabels.country} :* ${this.formData.country}\n` +
      `*${waLabels.activity} :* ${this.formData.activity || '-'}\n` +
      `*${waLabels.email} :* ${this.formData.email || '-'}\n` +
      `*${waLabels.phone} :* ${fullPhone}\n\n` +
      `*${waLabels.message} :*\n${this.formData.message}`;

    const waUrl = `https://wa.me/${this.targetWhatsApp}?text=${encodeURIComponent(waText)}`;
    window.open(waUrl, '_blank');

    this.isSubmitting = false;
    this.submitSuccess = true;

    this.formData = {
      name: '',
      company: '',
      country: lang === 'de' ? 'Deutschland' : 'France',
      activity: '',
      email: '',
      dialCode: lang === 'de' ? '+49' : '+33',
      phone: '',
      message: ''
    };
  }
}
