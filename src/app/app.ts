import { Component, signal } from '@angular/core';
import { HeroListComponent } from './components/hero-list/hero-list.component';
import { HeroFormComponent } from './components/hero-form/hero-form.component';
import { HeroSearchComponent } from './components/hero-search/hero-search.component';
import { Hero } from './models/hero.model';

@Component({
  selector: 'app-root',
  imports: [HeroListComponent, HeroFormComponent, HeroSearchComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('🦸‍♂️ Hero Manager - Quản lý Anh hùng');
  selectedHero = signal<Hero | null>(null);

  onHeroSelected(hero: Hero): void {
    this.selectedHero.set(hero);
  }

  onFormSubmitted(): void {
    this.selectedHero.set(null);
  }
}
