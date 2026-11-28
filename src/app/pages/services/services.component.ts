import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterLink, NavBarComponent, FooterComponent],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css'
})
export class ServicesComponent {
  steps = [
    {
      num: '01',
      tagKey: 'srv.step1.tag',
      titleKey: 'srv.step1.title',
      descKey: 'srv.step1.desc',
      bulletKeys: ['srv.step1.b1', 'srv.step1.b2', 'srv.step1.b3'],
      image: 'assets/images/sweet-pepper.jpg'
    },
    {
      num: '02',
      tagKey: 'srv.step2.tag',
      titleKey: 'srv.step2.title',
      descKey: 'srv.step2.desc',
      bulletKeys: ['srv.step2.b1', 'srv.step2.b2', 'srv.step2.b3'],
      image: 'assets/images/cheddar.jpg'
    },
    {
      num: '03',
      tagKey: 'srv.step3.tag',
      titleKey: 'srv.step3.title',
      descKey: 'srv.step3.desc',
      bulletKeys: ['srv.step3.b1', 'srv.step3.b2', 'srv.step3.b3'],
      image: 'assets/images/hot-fire.jpg'
    },
    {
      num: '04',
      tagKey: 'srv.step4.tag',
      titleKey: 'srv.step4.title',
      descKey: 'srv.step4.desc',
      bulletKeys: ['srv.step4.b1', 'srv.step4.b2', 'srv.step4.b3'],
      image: 'assets/images/lantico-caps.jpg'
    }
  ];

  exportDocs = [
    { code: 'CO', titleKey: 'srv.doc1.title', descKey: 'srv.doc1.desc' },
    { code: 'EUR.1', titleKey: 'srv.doc2.title', descKey: 'srv.doc2.desc' },
    { code: 'HS', titleKey: 'srv.doc3.title', descKey: 'srv.doc3.desc' },
    { code: 'FT', titleKey: 'srv.doc4.title', descKey: 'srv.doc4.desc' }
  ];

  constructor(public t: TranslationService) {}
}
