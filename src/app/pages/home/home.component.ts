import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, NavBarComponent, FooterComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  pillars = [
    { tagKey: 'about.p1.tag', titleKey: 'about.p1.title', descKey: 'about.p1.desc' },
    { tagKey: 'about.p2.tag', titleKey: 'about.p2.title', descKey: 'about.p2.desc' },
    { tagKey: 'about.p3.tag', titleKey: 'about.p3.title', descKey: 'about.p3.desc' },
    { tagKey: 'about.p4.tag', titleKey: 'about.p4.title', descKey: 'about.p4.desc' }
  ];

  circuits = ['about.c1', 'about.c2', 'about.c3', 'about.c4', 'about.c5', 'about.c6'];

  constructor(public t: TranslationService) {}
}
