import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslationService } from '../../services/translation.service';

export interface ProductCardItem {
  id: string;
  brand: string;
  titleKey: string;
  fallbackTitle: string;
  taglineKey: string;
  image: string;
  fragment: string;
  ean13: string;
  badgeKeys: string[];
}

@Component({
  selector: 'app-product-grid',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-grid.component.html',
  styleUrl: './product-grid.component.css'
})
export class ProductGridComponent {
  @Input() showLantico = true;

  crunchixProducts: ProductCardItem[] = [
    {
      id: 'sweet-pepper',
      brand: 'CRUNCHIX',
      titleKey: 'flavor.sweet_pepper',
      fallbackTitle: 'CRUNCHIX Baked Sweet Pepper Corn Sticks',
      taglineKey: 'prod.sweet.tagline',
      image: 'assets/images/sweet-pepper.jpg',
      fragment: 'sweet-pepper-title',
      ean13: '3760458700149',
      badgeKeys: ['prod.badge.baked_short', 'prod.badge.vegan', 'prod.badge.iso']
    },
    {
      id: 'cheddar',
      brand: 'CRUNCHIX',
      titleKey: 'flavor.cheddar',
      fallbackTitle: 'CRUNCHIX Baked Cheddar Corn Sticks',
      taglineKey: 'prod.cheddar.tagline',
      image: 'assets/images/cheddar.jpg',
      fragment: 'cheddar-title',
      ean13: '3760458700156',
      badgeKeys: ['prod.badge.baked_short', 'prod.badge.vegan', 'prod.badge.iso']
    },
    {
      id: 'hot-fire',
      brand: 'CRUNCHIX',
      titleKey: 'flavor.hot_fire',
      fallbackTitle: 'CRUNCHIX Baked Hot Fire Corn Sticks',
      taglineKey: 'prod.hot.tagline',
      image: 'assets/images/hot-fire.jpg',
      fragment: 'hot-fire-title',
      ean13: '3760458700163',
      badgeKeys: ['prod.badge.baked_short', 'prod.badge.vegan', 'prod.badge.iso']
    }
  ];

  constructor(public t: TranslationService) {}
}
