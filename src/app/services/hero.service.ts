import { Injectable, signal, computed } from '@angular/core';
import { Hero, HeroStats, SortField, SortDirection } from '../models/hero.model';

@Injectable({
  providedIn: 'root'
})
export class HeroService {
  private readonly STORAGE_KEY = 'hero-manager-data';
  
  private heroesSignal = signal<Hero[]>(this.loadFromStorage());
  private searchTermSignal = signal<string>('');
  private statusFilterSignal = signal<string>('all');
  private sortFieldSignal = signal<SortField>('name');
  private sortDirectionSignal = signal<SortDirection>('asc');

  heroes = this.heroesSignal.asReadonly();
  searchTerm = this.searchTermSignal.asReadonly();
  statusFilter = this.statusFilterSignal.asReadonly();
  sortField = this.sortFieldSignal.asReadonly();
  sortDirection = this.sortDirectionSignal.asReadonly();

  // Computed filtered and sorted heroes
  filteredHeroes = computed(() => {
    let filtered = this.heroesSignal();
    
    // Apply search filter
    const search = this.searchTermSignal().toLowerCase();
    if (search) {
      filtered = filtered.filter(hero => 
        hero.name.toLowerCase().includes(search) ||
        hero.power?.toLowerCase().includes(search) ||
        hero.team?.toLowerCase().includes(search) ||
        hero.location.toLowerCase().includes(search)
      );
    }

    // Apply status filter
    const status = this.statusFilterSignal();
    if (status !== 'all') {
      filtered = filtered.filter(hero => hero.status === status);
    }

    // Apply sorting
    const field = this.sortFieldSignal();
    const direction = this.sortDirectionSignal();
    
    filtered.sort((a, b) => {
      let aValue: any = a[field];
      let bValue: any = b[field];
      
      if (field === 'joinDate') {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      }
      
      if (aValue < bValue) return direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return direction === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  });

  // Computed statistics
  stats = computed((): HeroStats => {
    const heroes = this.heroesSignal();
    const activeHeroes = heroes.filter(h => h.status === 'active');
    
    return {
      totalHeroes: heroes.length,
      activeHeroes: activeHeroes.length,
      averageLevel: heroes.length > 0 ? Math.round(heroes.reduce((sum, h) => sum + h.level, 0) / heroes.length) : 0,
      averageRating: heroes.length > 0 ? Math.round((heroes.reduce((sum, h) => sum + h.rating, 0) / heroes.length) * 10) / 10 : 0
    };
  });

  constructor() {
    // Constructor is empty - we save manually after each operation
  }

  addHero(hero: Omit<Hero, 'id'>): void {
    const newId = Math.max(...this.heroesSignal().map(h => h.id), 0) + 1;
    this.heroesSignal.update(heroes => [...heroes, { ...hero, id: newId }]);
    this.saveToStorage();
  }

  deleteHero(id: number): void {
    this.heroesSignal.update(heroes => heroes.filter(h => h.id !== id));
    this.saveToStorage();
  }

  updateHero(updatedHero: Hero): void {
    this.heroesSignal.update(heroes => 
      heroes.map(h => h.id === updatedHero.id ? updatedHero : h)
    );
    this.saveToStorage();
  }

  setSearchTerm(term: string): void {
    this.searchTermSignal.set(term);
  }

  setStatusFilter(status: string): void {
    this.statusFilterSignal.set(status);
  }

  setSorting(field: SortField, direction: SortDirection): void {
    this.sortFieldSignal.set(field);
    this.sortDirectionSignal.set(direction);
  }

  getHeroById(id: number): Hero | undefined {
    return this.heroesSignal().find(h => h.id === id);
  }

  private loadFromStorage(): Hero[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Convert date strings back to Date objects
        return parsed.map((hero: any) => ({
          ...hero,
          joinDate: new Date(hero.joinDate)
        }));
      }
    } catch (error) {
      console.error('Error loading from localStorage:', error);
    }
    
    // Default heroes if no storage or error
    return [
      { 
        id: 1, 
        name: 'Superman', 
        joinDate: new Date('2020-01-15'), 
        power: 'Flight, Super Strength', 
        level: 95,
        status: 'active' as const,
        team: 'Justice League',
        location: 'Metropolis',
        description: 'The Man of Steel, protector of Earth',
        rating: 5
      },
      { 
        id: 2, 
        name: 'Batman', 
        joinDate: new Date('2019-03-22'), 
        power: 'Intelligence, Martial Arts', 
        level: 88,
        status: 'active' as const,
        team: 'Justice League',
        location: 'Gotham City',
        description: 'The Dark Knight, World\'s Greatest Detective',
        rating: 5
      },
      { 
        id: 3, 
        name: 'Wonder Woman', 
        joinDate: new Date('2021-07-10'), 
        power: 'Super Strength, Lasso of Truth', 
        level: 92,
        status: 'active' as const,
        team: 'Justice League',
        location: 'Themyscira',
        description: 'Amazonian Princess and warrior',
        rating: 5
      }
    ];
  }

  private saveToStorage(): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.heroesSignal()));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }
}