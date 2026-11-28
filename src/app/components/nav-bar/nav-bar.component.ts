import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.css'
})
export class NavBarComponent {
  readonly topBarPhoneDisplay = '+33 7 73 17 35 72';
  readonly topBarPhoneHref = 'tel:+33773173572';
  readonly topBarEmail = 'Contact.amdalfood@gmail.com';

  constructor(public t: TranslationService) {}

  changeLang(lang: string): void {
    this.t.setLanguage(lang);
  }
}
