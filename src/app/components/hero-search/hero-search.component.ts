import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeroService } from '../../services/hero.service';
import { SortField, SortDirection } from '../../models/hero.model';

@Component({
  selector: 'app-hero-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="search-container">
      <div class="search-row">
        <div class="search-field">
          <label for="search">🔍 Tìm kiếm:</label>
          <input 
            type="text" 
            id="search"
            [ngModel]="heroService.searchTerm()"
            (ngModelChange)="onSearchChange($event)"
            placeholder="Tìm theo tên, năng lực, đội, địa điểm...">
        </div>

        <div class="filter-field">
          <label for="status">📊 Trạng thái:</label>
          <select 
            id="status"
            [ngModel]="heroService.statusFilter()"
            (ngModelChange)="onStatusChange($event)">
            <option value="all">Tất cả</option>
            <option value="active">Hoạt động</option>
            <option value="inactive">Không hoạt động</option>
            <option value="retired">Nghỉ hưu</option>
          </select>
        </div>

        <div class="sort-field">
          <label for="sortField">📈 Sắp xếp:</label>
          <select 
            id="sortField"
            [ngModel]="heroService.sortField()"
            (ngModelChange)="onSortFieldChange($event)">
            <option value="name">Tên</option>
            <option value="level">Cấp độ</option>
            <option value="rating">Đánh giá</option>
            <option value="joinDate">Ngày gia nhập</option>
          </select>
        </div>

        <div class="sort-direction">
          <button 
            class="sort-btn"
            (click)="toggleSortDirection()"
            [title]="heroService.sortDirection() === 'asc' ? 'Tăng dần' : 'Giảm dần'">
            {{ heroService.sortDirection() === 'asc' ? '⬆️' : '⬇️' }}
          </button>
        </div>
      </div>

      <div class="stats-row">
        <div class="stat-card">
          <span class="stat-value">{{ heroService.stats().totalHeroes }}</span>
          <span class="stat-label">Tổng số</span>
        </div>
        <div class="stat-card">
          <span class="stat-value">{{ heroService.stats().activeHeroes }}</span>
          <span class="stat-label">Hoạt động</span>
        </div>
        <div class="stat-card">
          <span class="stat-value">{{ heroService.stats().averageLevel }}</span>
          <span class="stat-label">Cấp độ TB</span>
        </div>
        <div class="stat-card">
          <span class="stat-value">{{ heroService.stats().averageRating }}</span>
          <span class="stat-label">Đánh giá TB</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .search-container {
      background: white;
      padding: 20px;
      border-radius: 12px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      margin-bottom: 20px;
    }

    .search-row {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr auto;
      gap: 16px;
      align-items: end;
      margin-bottom: 20px;
    }

    .search-field, .filter-field, .sort-field {
      display: flex;
      flex-direction: column;
    }

    label {
      font-weight: 600;
      margin-bottom: 6px;
      color: #374151;
      font-size: 14px;
    }

    input, select {
      padding: 10px 12px;
      border: 2px solid #e5e7eb;
      border-radius: 8px;
      font-size: 14px;
      transition: all 0.2s ease;
    }

    input:focus, select:focus {
      outline: none;
      border-color: #3b82f6;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }

    .sort-btn {
      background: #f3f4f6;
      border: 2px solid #e5e7eb;
      border-radius: 8px;
      padding: 10px 12px;
      cursor: pointer;
      font-size: 16px;
      transition: all 0.2s ease;
      height: 42px;
    }

    .sort-btn:hover {
      background: #e5e7eb;
      border-color: #d1d5db;
    }

    .stats-row {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
    }

    .stat-card {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 16px;
      border-radius: 10px;
      text-align: center;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }

    .stat-value {
      display: block;
      font-size: 24px;
      font-weight: bold;
      margin-bottom: 4px;
    }

    .stat-label {
      font-size: 12px;
      opacity: 0.9;
    }

    @media (max-width: 768px) {
      .search-row {
        grid-template-columns: 1fr;
        gap: 12px;
      }

      .stats-row {
        grid-template-columns: repeat(2, 1fr);
      }
    }
  `]
})
export class HeroSearchComponent {
  heroService = inject(HeroService);

  onSearchChange(term: string): void {
    this.heroService.setSearchTerm(term);
  }

  onStatusChange(status: string): void {
    this.heroService.setStatusFilter(status);
  }

  onSortFieldChange(field: string): void {
    this.heroService.setSorting(field as SortField, this.heroService.sortDirection());
  }

  toggleSortDirection(): void {
    const currentDirection = this.heroService.sortDirection();
    const newDirection: SortDirection = currentDirection === 'asc' ? 'desc' : 'asc';
    this.heroService.setSorting(this.heroService.sortField(), newDirection);
  }
}