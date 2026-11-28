import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { ProductGridComponent } from '../../components/product-grid/product-grid.component';
import { TranslationService } from '../../services/translation.service';

interface HeroSlide {
  id: string;
  labelKey: string;
  brand: string;
  badge: string;
  image: string;
  metricA: string;
  metricBKey: string;
}

interface FeatureTab {
  code: string;
  titleKey: string;
  subtitleKey: string;
  descKey: string;
  image: string;
  badge: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, NavBarComponent, FooterComponent, ProductGridComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  heroSlides: HeroSlide[] = [
    {
      id: 'sweet-pepper',
      labelKey: 'flavor.sweet_pepper',
      brand: 'CRUNCHIX',
      badge: 'SWEET PEPPER · 150 G',
      image: 'assets/images/sweet-pepper.jpg',
      metricA: '12 × 150 g',
      metricBKey: 'home.device.carton_val'
    },
    {
      id: 'cheddar',
      labelKey: 'flavor.cheddar',
      brand: 'CRUNCHIX',
      badge: 'CHEDDAR · 150 G',
      image: 'assets/images/cheddar.jpg',
      metricA: '12 × 150 g',
      metricBKey: 'home.device.carton_val'
    },
    {
      id: 'hot-fire',
      labelKey: 'flavor.hot_fire',
      brand: 'CRUNCHIX',
      badge: 'HOT FIRE · 150 G',
      image: 'assets/images/hot-fire.jpg',
      metricA: '12 × 150 g',
      metricBKey: 'home.device.carton_val'
    },
    {
      id: 'lantico',
      labelKey: 'prod.lantico.badge',
      brand: 'CAFFÈ L’ANTICO 1909',
      badge: 'ESPRESSO 1909',
      image: 'assets/images/lantico-caps.jpg',
      metricA: 'Red · Gold · Orange',
      metricBKey: 'prod.lantico.var_beans'
    }
  ];

  featureTabs: FeatureTab[] = [
    {
      code: '01',
      titleKey: 'home.card1.title1',
      subtitleKey: 'home.card1.title2',
      descKey: 'home.card1.desc',
      image: 'assets/images/sweet-pepper.jpg',
      badge: 'CRUNCHIX · 150 G'
    },
    {
      code: '02',
      titleKey: 'home.card2.title1',
      subtitleKey: 'home.card2.title2',
      descKey: 'home.card2.desc',
      image: 'assets/images/cheddar.jpg',
      badge: 'DIRECT B2B'
    },
    {
      code: '03',
      titleKey: 'home.card3.title1',
      subtitleKey: 'home.card3.title2',
      descKey: 'home.card3.desc',
      image: 'assets/images/hot-fire.jpg',
      badge: 'FRANCE & EXPORT'
    },
    {
      code: '04',
      titleKey: 'prod.lantico.badge',
      subtitleKey: 'prod.lantico.title2',
      descKey: 'prod.lantico.desc',
      image: 'assets/images/lantico-caps-gold.jpg',
      badge: 'CAFFÈ L’ANTICO 1909'
    }
  ];

  marqueeKeys = [
    'home.actor1',
    'home.actor2',
    'home.actor3',
    'home.actor4',
    'home.actor5',
    'home.actor6',
    'home.int.m2_title'
  ];

  faqs = [
    { q: 'home.faq.q1', a: 'home.faq.a1' },
    { q: 'home.faq.q2', a: 'home.faq.a2' },
    { q: 'home.faq.q3', a: 'home.faq.a3' },
    { q: 'home.faq.q4', a: 'home.faq.a4' }
  ];

  selectedSlideIndex = 0;
  selectedTabIndex = 0;
  openFaqIndex: number | null = 0;

  constructor(public t: TranslationService) {}

  get activeSlide(): HeroSlide {
    return this.heroSlides[this.selectedSlideIndex];
  }

  get activeTab(): FeatureTab {
    return this.featureTabs[this.selectedTabIndex];
  }

  selectSlide(index: number): void {
    this.selectedSlideIndex = index;
  }

  selectTab(index: number): void {
    this.selectedTabIndex = index;
  }

  toggleFaq(index: number): void {
    this.openFaqIndex = this.openFaqIndex === index ? null : index;
  }
}
