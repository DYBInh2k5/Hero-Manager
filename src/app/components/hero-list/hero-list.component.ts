import { Component, inject, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroService } from '../../services/hero.service';
import { Hero } from '../../models/hero.model';

@Component({
  selector: 'app-hero-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="hero-list">
      <div class="list-header">
        <h2>🦸‍♂️ Danh sách Anh hùng</h2>
        <div class="results-count">
          {{ heroService.filteredHeroes().length }} / {{ heroService.heroes().length }} anh hùng
        </div>
      </div>
      
      <div class="heroes-grid">
        @for (hero of heroService.filteredHeroes(); track hero.id) {
          <div class="hero-card" (click)="onHeroSelect(hero)" [class]="'status-' + hero.status">
            @if (hero.avatar) {
              <div class="hero-avatar">
                <img [src]="hero.avatar" [alt]="hero.name" (error)="onImageError($event)">
              </div>
            } @else {
              <div class="hero-avatar placeholder">
                <span class="avatar-text">{{ getInitials(hero.name) }}</span>
              </div>
            }
            
            <div class="hero-content">
              <div class="hero-header">
                <h3>{{ hero.name | uppercase }}</h3>
                <div class="hero-level">Lv.{{ hero.level }}</div>
              </div>
              
              <div class="hero-rating">
                @for (star of [1,2,3,4,5]; track star) {
                  <span class="star" [class.filled]="star <= hero.rating">⭐</span>
                }
              </div>
              
              <div class="hero-info">
                <p><strong>🆔 ID:</strong> {{ hero.id }}</p>
                <p><strong>📅 Gia nhập:</strong> {{ hero.joinDate | date:'dd/MM/yyyy' }}</p>
                <p><strong>📍 Địa điểm:</strong> {{ hero.location }}</p>
                @if (hero.team) {
                  <p><strong>👥 Đội:</strong> {{ hero.team }}</p>
                }
                @if (hero.power) {
                  <p><strong>⚡ Năng lực:</strong> {{ hero.power }}</p>
                }
                @if (hero.description) {
                  <p class="description"><strong>📝 Mô tả:</strong> {{ hero.description }}</p>
                }
              </div>
              
              <div class="hero-status">
                <span class="status-badge" [class]="'status-' + hero.status">
                  {{ getStatusText(hero.status) }}
                </span>
              </div>
            </div>
            
            <button 
              class="delete-btn" 
              (click)="onDelete($event, hero.id)"
              title="Xóa anh hùng">
              🗑️
            </button>
          </div>
        } @empty {
          <div class="empty-state">
            <div class="empty-icon">🔍</div>
            <h3>Không tìm thấy anh hùng nào</h3>
            <p>Thử thay đổi bộ lọc hoặc thêm anh hùng mới!</p>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .hero-list {
      padding: 20px;
    }

    .list-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }

    .list-header h2 {
      margin: 0;
      color: #1f2937;
      font-size: 28px;
      font-weight: 700;
    }

    .results-count {
      background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
      color: white;
      padding: 8px 16px;
      border-radius: 20px;
      font-size: 14px;
      font-weight: 600;
    }

    .heroes-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
      gap: 24px;
    }

    .hero-card {
      background: white;
      border-radius: 16px;
      padding: 20px;
      cursor: pointer;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      position: relative;
      overflow: hidden;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
      border: 2px solid transparent;
    }

    .hero-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, #10b981, #3b82f6, #8b5cf6);
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .hero-card:hover {
      transform: translateY(-8px) scale(1.02);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
      border-color: #e5e7eb;
    }

    .hero-card:hover::before {
      opacity: 1;
    }

    .hero-card.status-active {
      border-left: 4px solid #10b981;
    }

    .hero-card.status-inactive {
      border-left: 4px solid #f59e0b;
    }

    .hero-card.status-retired {
      border-left: 4px solid #6b7280;
    }

    .hero-avatar {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      margin: 0 auto 16px;
      overflow: hidden;
      position: relative;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    .hero-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .hero-avatar.placeholder {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .avatar-text {
      color: white;
      font-weight: bold;
      font-size: 20px;
    }

    .hero-content {
      text-align: center;
    }

    .hero-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }

    .hero-card h3 {
      margin: 0;
      color: #1f2937;
      font-size: 20px;
      font-weight: 700;
    }

    .hero-level {
      background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
      color: white;
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 600;
    }

    .hero-rating {
      margin-bottom: 16px;
    }

    .star {
      font-size: 16px;
      opacity: 0.3;
      transition: all 0.2s ease;
    }

    .star.filled {
      opacity: 1;
      transform: scale(1.1);
    }

    .hero-info {
      text-align: left;
      margin-bottom: 16px;
    }

    .hero-info p {
      margin: 8px 0;
      color: #4b5563;
      font-size: 14px;
      line-height: 1.4;
    }

    .hero-info strong {
      color: #1f2937;
    }

    .description {
      font-style: italic;
      background: #f9fafb;
      padding: 8px;
      border-radius: 6px;
      border-left: 3px solid #3b82f6;
    }

    .hero-status {
      display: flex;
      justify-content: center;
    }

    .status-badge {
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
    }

    .status-badge.status-active {
      background: #d1fae5;
      color: #065f46;
    }

    .status-badge.status-inactive {
      background: #fef3c7;
      color: #92400e;
    }

    .status-badge.status-retired {
      background: #f3f4f6;
      color: #374151;
    }

    .delete-btn {
      position: absolute;
      top: 12px;
      right: 12px;
      background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
      color: white;
      border: none;
      border-radius: 50%;
      width: 36px;
      height: 36px;
      cursor: pointer;
      font-size: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
      opacity: 0;
      transform: scale(0.8);
    }

    .hero-card:hover .delete-btn {
      opacity: 1;
      transform: scale(1);
    }

    .delete-btn:hover {
      transform: scale(1.1);
      box-shadow: 0 4px 12px rgba(239, 68, 68, 0.4);
    }

    .empty-state {
      grid-column: 1 / -1;
      text-align: center;
      padding: 60px 20px;
      color: #6b7280;
    }

    .empty-icon {
      font-size: 64px;
      margin-bottom: 16px;
      opacity: 0.5;
    }

    .empty-state h3 {
      margin: 0 0 8px 0;
      font-size: 24px;
      color: #374151;
    }

    .empty-state p {
      margin: 0;
      font-size: 16px;
    }

    @media (max-width: 768px) {
      .heroes-grid {
        grid-template-columns: 1fr;
      }
      
      .list-header {
        flex-direction: column;
        gap: 12px;
        text-align: center;
      }
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .hero-card {
      animation: slideIn 0.3s ease-out;
    }
  `]
})
export class HeroListComponent {
  heroService = inject(HeroService);
  heroSelected = output<Hero>();

  onHeroSelect(hero: Hero): void {
    this.heroSelected.emit(hero);
  }

  onDelete(event: Event, heroId: number): void {
    event.stopPropagation();
    if (confirm('Bạn có chắc chắn muốn xóa anh hùng này?')) {
      this.heroService.deleteHero(heroId);
    }
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

  getStatusText(status: string): string {
    const statusMap = {
      'active': 'Hoạt động',
      'inactive': 'Không hoạt động',
      'retired': 'Nghỉ hưu'
    };
    return statusMap[status as keyof typeof statusMap] || status;
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.style.display = 'none';
  }
}