import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-quality',
  standalone: true,
  imports: [CommonModule, RouterLink, NavBarComponent, FooterComponent],
  templateUrl: './quality.component.html',
  styleUrl: './quality.component.css'
})
export class QualityComponent {
  standards = [
    { code: 'ISO 22000', labelKey: 'qual.std1.label' },
    { code: 'HACCP', labelKey: 'qual.std2.label' },
    { code: 'GS1 / EAN-13', labelKey: 'qual.std3.label' },
    { code: 'INCO 1169/2011', labelKey: 'qual.std4.label' },
    { code: '100% VEGAN', labelKey: 'qual.std5.label' }
  ];

  traceabilitySpecs = [
    { labelKey: 'qual.tr1.l', value: '3760458700156' },
    { labelKey: 'qual.tr2.l', valueKey: 'qual.tr2.v' },
    { labelKey: 'qual.tr3.l', valueKey: 'qual.tr3.v' },
    { labelKey: 'qual.tr4.l', valueKey: 'qual.tr4.v' }
  ];

  constructor(public t: TranslationService) {}
}
