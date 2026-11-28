import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { TranslationService } from '../../services/translation.service';

export interface LanticoVariant {
  id: string;
  label: string;
  labelKey?: string;
  subtitle?: string;
  subtitleKey?: string;
  intensity?: number;
  descKey: string;
  image: string;
  accent: string;
}

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterLink, NavBarComponent, FooterComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
  lanticoVariants: LanticoVariant[] = [
    {
      id: 'all',
      label: 'Collection 1909',
      labelKey: 'prod.lantico.var_all',
      subtitle: 'Red · Gold · Orange',
      descKey: 'prod.lantico.var_all_desc',
      image: 'assets/images/lantico-caps.jpg',
      accent: '#d19132'
    },
    {
      id: 'red',
      label: 'Red Premium',
      subtitleKey: 'prod.lantico.sub_caps',
      intensity: 9,
      descKey: 'prod.lantico.var_red_desc',
      image: 'assets/images/lantico-caps-red.jpg',
      accent: '#c92a2a'
    },
    {
      id: 'gold',
      label: 'Gold Exclusive',
      subtitleKey: 'prod.lantico.sub_caps',
      intensity: 7,
      descKey: 'prod.lantico.var_gold_desc',
      image: 'assets/images/lantico-caps-gold.jpg',
      accent: '#d19132'
    },
    {
      id: 'orange',
      label: 'Orange Arabica 100%',
      subtitleKey: 'prod.lantico.sub_caps',
      intensity: 5,
      descKey: 'prod.lantico.var_orange_desc',
      image: 'assets/images/lantico-caps-orange.jpg',
      accent: '#e8590c'
    },
    {
      id: 'beans',
      label: 'Gold Edition 1 kg',
      labelKey: 'prod.lantico.var_beans',
      subtitleKey: 'prod.lantico.sub_beans',
      intensity: 8,
      descKey: 'prod.lantico.var_beans_desc',
      image: 'assets/images/lantico-grains-gold.jpg',
      accent: '#d19132'
    }
  ];

  selectedLanticoIndex = 0;

  constructor(public t: TranslationService) {}

  get activeLantico(): LanticoVariant {
    return this.lanticoVariants[this.selectedLanticoIndex];
  }

  selectLantico(index: number): void {
    this.selectedLanticoIndex = index;
  }
}
