import { Component, HostListener, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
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
  // Coordonnées affichées dans la barre jaune supérieure (Top Bar)
  readonly topBarPhoneDisplay = '+33 7 73 17 35 72';
  readonly topBarPhoneHref = 'tel:+33773173572';
  readonly topBarEmail = 'Contact.amdalfood@gmail.com';

  mobileMenuOpen = false;
  isScrolled = false;
  private isBrowser: boolean;

  constructor(
    public t: TranslationService,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (this.isBrowser) {
      this.isScrolled = window.scrollY > 24;
    }
  }

  changeLang(lang: string): void {
    this.t.setLanguage(lang);
  }

  toggleMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMenu(): void {
    this.mobileMenuOpen = false;
  }
}
