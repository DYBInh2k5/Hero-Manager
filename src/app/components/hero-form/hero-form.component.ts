import { Component, inject, input, output, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeroService } from '../../services/hero.service';
import { Hero } from '../../models/hero.model';

@Component({
  selector: 'app-hero-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="hero-form" [class.editing]="selectedHero()">
      <div class="form-header">
        <h2>{{ selectedHero() ? '✏️ Chỉnh sửa Anh hùng' : '➕ Thêm Anh hùng mới' }}</h2>
        @if (selectedHero()) {
          <button class="close-btn" (click)="onCancel()" title="Đóng">✕</button>
        }
      </div>
      
      <form (ngSubmit)="onSubmit()" #heroForm="ngForm" class="hero-form-grid">
        <div class="form-section">
          <h3>📝 Thông tin cơ bản</h3>
          
          <div class="form-group">
            <label for="name">Tên anh hùng *</label>
            <input 
              type="text" 
              id="name" 
              name="name"
              [ngModel]="formData().name"
              (ngModelChange)="updateName($event)"
              required 
              #nameInput="ngModel"
              placeholder="Nhập tên anh hùng">
            @if (nameInput.invalid && nameInput.touched) {
              <div class="error">Tên anh hùng là bắt buộc</div>
            }
          </div>

          <div class="form-group">
            <label for="description">Mô tả</label>
            <textarea 
              id="description" 
              name="description"
              [ngModel]="formData().description"
              (ngModelChange)="updateDescription($event)"
              placeholder="Mô tả về anh hùng..."
              rows="3"></textarea>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="level">Cấp độ *</label>
              <input 
                type="number" 
                id="level" 
                name="level"
                [ngModel]="formData().level"
                (ngModelChange)="updateLevel($event)"
                min="1" 
                max="100"
                required
                #levelInput="ngModel">
              @if (levelInput.invalid && levelInput.touched) {
                <div class="error">Cấp độ từ 1-100</div>
              }
            </div>

            <div class="form-group">
              <label for="rating">Đánh giá *</label>
              <div class="rating-input">
                @for (star of [1,2,3,4,5]; track star) {
                  <button 
                    type="button"
                    class="star-btn"
                    [class.active]="star <= formData().rating"
                    (click)="updateRating(star)">
                    ⭐
                  </button>
                }
              </div>
            </div>
          </div>
        </div>

        <div class="form-section">
          <h3>⚡ Năng lực & Đội nhóm</h3>
          
          <div class="form-group">
            <label for="power">Siêu năng lực</label>
            <input 
              type="text" 
              id="power" 
              name="power"
              [ngModel]="formData().power"
              (ngModelChange)="updatePower($event)"
              placeholder="Ví dụ: Bay, Siêu sức mạnh, Tàng hình...">
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="team">Đội/Tổ chức</label>
              <input 
                type="text" 
                id="team" 
                name="team"
                [ngModel]="formData().team"
                (ngModelChange)="updateTeam($event)"
                placeholder="Ví dụ: Justice League, Avengers...">
            </div>

            <div class="form-group">
              <label for="status">Trạng thái *</label>
              <select 
                id="status" 
                name="status"
                [ngModel]="formData().status"
                (ngModelChange)="updateStatus($event)"
                required>
                <option value="active">Hoạt động</option>
                <option value="inactive">Không hoạt động</option>
                <option value="retired">Nghỉ hưu</option>
              </select>
            </div>
          </div>
        </div>

        <div class="form-section">
          <h3>📍 Thông tin khác</h3>
          
          <div class="form-row">
            <div class="form-group">
              <label for="location">Địa điểm *</label>
              <input 
                type="text" 
                id="location" 
                name="location"
                [ngModel]="formData().location"
                (ngModelChange)="updateLocation($event)"
                required
                #locationInput="ngModel"
                placeholder="Ví dụ: Metropolis, Gotham City...">
              @if (locationInput.invalid && locationInput.touched) {
                <div class="error">Địa điểm là bắt buộc</div>
              }
            </div>

            <div class="form-group">
              <label for="joinDate">Ngày gia nhập *</label>
              <input 
                type="date" 
                id="joinDate" 
                name="joinDate"
                [ngModel]="formData().joinDate"
                (ngModelChange)="updateJoinDate($event)"
                required 
                #dateInput="ngModel">
              @if (dateInput.invalid && dateInput.touched) {
                <div class="error">Ngày gia nhập là bắt buộc</div>
              }
            </div>
          </div>

          <div class="form-group">
            <label for="avatar">Avatar URL</label>
            <input 
              type="url" 
              id="avatar" 
              name="avatar"
              [ngModel]="formData().avatar"
              (ngModelChange)="updateAvatar($event)"
              placeholder="https://example.com/avatar.jpg">
          </div>
        </div>

        <div class="form-actions">
          <button 
            type="submit" 
            [disabled]="heroForm.invalid"
            class="submit-btn">
            {{ selectedHero() ? '💾 Cập nhật' : '➕ Thêm mới' }}
          </button>
          
          @if (selectedHero()) {
            <button 
              type="button" 
              (click)="onCancel()"
              class="cancel-btn">
              ❌ Hủy
            </button>
          }
        </div>
      </form>
    </div>
  `,
  styles: [`
    .hero-form {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 24px;
      border-radius: 16px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.1);
      margin-bottom: 24px;
      color: white;
      position: relative;
      overflow: hidden;
    }

    .hero-form::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(255,255,255,0.1);
      backdrop-filter: blur(10px);
      z-index: -1;
    }

    .form-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }

    .form-header h2 {
      margin: 0;
      font-size: 24px;
      font-weight: 700;
    }

    .close-btn {
      background: rgba(255,255,255,0.2);
      border: none;
      border-radius: 50%;
      width: 32px;
      height: 32px;
      color: white;
      cursor: pointer;
      font-size: 16px;
      transition: all 0.2s ease;
    }

    .close-btn:hover {
      background: rgba(255,255,255,0.3);
      transform: scale(1.1);
    }

    .hero-form-grid {
      display: grid;
      gap: 24px;
    }

    .form-section {
      background: rgba(255,255,255,0.1);
      padding: 20px;
      border-radius: 12px;
      backdrop-filter: blur(5px);
    }

    .form-section h3 {
      margin: 0 0 16px 0;
      font-size: 18px;
      font-weight: 600;
      border-bottom: 2px solid rgba(255,255,255,0.3);
      padding-bottom: 8px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .form-group {
      margin-bottom: 16px;
    }

    label {
      display: block;
      margin-bottom: 6px;
      font-weight: 600;
      font-size: 14px;
    }

    input, select, textarea {
      width: 100%;
      padding: 12px 16px;
      border: 2px solid rgba(255,255,255,0.3);
      border-radius: 8px;
      font-size: 14px;
      background: rgba(255,255,255,0.9);
      color: #333;
      transition: all 0.2s ease;
      box-sizing: border-box;
    }

    input:focus, select:focus, textarea:focus {
      outline: none;
      border-color: #fbbf24;
      box-shadow: 0 0 0 3px rgba(251, 191, 36, 0.3);
      transform: translateY(-1px);
    }

    textarea {
      resize: vertical;
      min-height: 80px;
    }

    .rating-input {
      display: flex;
      gap: 4px;
    }

    .star-btn {
      background: none;
      border: none;
      font-size: 24px;
      cursor: pointer;
      opacity: 0.3;
      transition: all 0.2s ease;
      padding: 4px;
      border-radius: 4px;
    }

    .star-btn.active {
      opacity: 1;
      transform: scale(1.1);
    }

    .star-btn:hover {
      opacity: 0.8;
      transform: scale(1.2);
    }

    .error {
      color: #fca5a5;
      font-size: 12px;
      margin-top: 4px;
      font-weight: 500;
    }

    .form-actions {
      display: flex;
      gap: 12px;
      margin-top: 24px;
      justify-content: center;
    }

    .submit-btn {
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      color: white;
      border: none;
      padding: 14px 28px;
      border-radius: 8px;
      cursor: pointer;
      font-size: 16px;
      font-weight: 600;
      transition: all 0.2s ease;
      box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
    }

    .submit-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4);
    }

    .submit-btn:disabled {
      background: #6b7280;
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
    }

    .cancel-btn {
      background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
      color: white;
      border: none;
      padding: 14px 28px;
      border-radius: 8px;
      cursor: pointer;
      font-size: 16px;
      font-weight: 600;
      transition: all 0.2s ease;
      box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);
    }

    .cancel-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(239, 68, 68, 0.4);
    }

    @media (max-width: 768px) {
      .form-row {
        grid-template-columns: 1fr;
      }
      
      .form-actions {
        flex-direction: column;
      }
    }
  `]
})
export class HeroFormComponent {
  private heroService = inject(HeroService);
  
  selectedHero = input<Hero | null>(null);
  formSubmitted = output<void>();
  
  formData = signal({
    name: '',
    power: '',
    joinDate: '',
    level: 1,
    status: 'active' as 'active' | 'inactive' | 'retired',
    team: '',
    location: '',
    description: '',
    avatar: '',
    rating: 1
  });

  constructor() {
    // Effect để cập nhật form khi selectedHero thay đổi
    effect(() => {
      const hero = this.selectedHero();
      if (hero) {
        this.formData.set({
          name: hero.name,
          power: hero.power || '',
          joinDate: hero.joinDate.toISOString().split('T')[0],
          level: hero.level,
          status: hero.status,
          team: hero.team || '',
          location: hero.location,
          description: hero.description || '',
          avatar: hero.avatar || '',
          rating: hero.rating
        });
      } else {
        this.resetForm();
      }
    });
  }

  onSubmit(): void {
    const data = this.formData();
    const heroData = {
      name: data.name,
      power: data.power || undefined,
      joinDate: new Date(data.joinDate),
      level: data.level,
      status: data.status,
      team: data.team || undefined,
      location: data.location,
      description: data.description || undefined,
      avatar: data.avatar || undefined,
      rating: data.rating
    };

    const currentHero = this.selectedHero();
    if (currentHero) {
      // Cập nhật anh hùng hiện tại
      this.heroService.updateHero({ ...heroData, id: currentHero.id });
    } else {
      // Thêm anh hùng mới
      this.heroService.addHero(heroData);
    }

    this.resetForm();
    this.formSubmitted.emit();
  }

  onCancel(): void {
    this.resetForm();
    this.formSubmitted.emit();
  }

  updateName(value: string): void {
    this.formData.update(data => ({ ...data, name: value }));
  }

  updatePower(value: string): void {
    this.formData.update(data => ({ ...data, power: value }));
  }

  updateJoinDate(value: string): void {
    this.formData.update(data => ({ ...data, joinDate: value }));
  }

  updateLevel(value: number): void {
    this.formData.update(data => ({ ...data, level: value }));
  }

  updateStatus(value: string): void {
    this.formData.update(data => ({ ...data, status: value as any }));
  }

  updateTeam(value: string): void {
    this.formData.update(data => ({ ...data, team: value }));
  }

  updateLocation(value: string): void {
    this.formData.update(data => ({ ...data, location: value }));
  }

  updateDescription(value: string): void {
    this.formData.update(data => ({ ...data, description: value }));
  }

  updateAvatar(value: string): void {
    this.formData.update(data => ({ ...data, avatar: value }));
  }

  updateRating(value: number): void {
    this.formData.update(data => ({ ...data, rating: value }));
  }

  private resetForm(): void {
    this.formData.set({
      name: '',
      power: '',
      joinDate: '',
      level: 1,
      status: 'active' as 'active' | 'inactive' | 'retired',
      team: '',
      location: '',
      description: '',
      avatar: '',
      rating: 1
    });
  }
}