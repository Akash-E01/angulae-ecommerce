import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartItem } from '../../core/models/cart.model';

@Component({
  selector: 'app-cart-item',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="cart-item">
      <a [routerLink]="['/products', item.product.id]" class="item-image">
        <img [src]="item.product.image" [alt]="item.product.title" />
      </a>

      <div class="item-details">
        <a [routerLink]="['/products', item.product.id]" class="item-title">
          {{ item.product.title }}
        </a>
        <span class="item-category">{{ item.product.category }}</span>
        <span class="item-price">\${{ item.product.price.toFixed(2) }}</span>
      </div>

      <div class="item-actions">
        <div class="quantity-controls">
          <button 
            class="qty-btn" 
            (click)="onDecrement()"
            [disabled]="item.quantity <= 1"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3.33334 8H12.6667" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
          <span class="quantity-value">{{ item.quantity }}</span>
          <button class="qty-btn" (click)="onIncrement()">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 3.33334V12.6667M3.33334 8H12.6667" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
        </div>

        <span class="item-total">\${{ (item.product.price * item.quantity).toFixed(2) }}</span>

        <button class="btn-remove" (click)="onRemove()" title="Remove item">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M2.5 5H4.16667H17.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M6.66666 5V3.33333C6.66666 2.89131 6.84225 2.46738 7.15481 2.15482C7.46737 1.84226 7.8913 1.66667 8.33332 1.66667H11.6667C12.1087 1.66667 12.5326 1.84226 12.8452 2.15482C13.1577 2.46738 13.3333 2.89131 13.3333 3.33333V5M15.8333 5V16.6667C15.8333 17.1087 15.6577 17.5326 15.3452 17.8452C15.0326 18.1577 14.6087 18.3333 14.1667 18.3333H5.83332C5.3913 18.3333 4.96737 18.1577 4.65481 17.8452C4.34225 17.5326 4.16666 17.1087 4.16666 16.6667V5H15.8333Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  `,
  styles: [`
    .cart-item {
      display: grid;
      grid-template-columns: 120px 1fr auto;
      gap: 1.5rem;
      padding: 1.5rem;
      background: white;
      border-radius: 16px;
      border: 1px solid #f0f0f0;
      transition: all 0.2s;

      &:hover {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      }
    }

    .item-image {
      width: 120px;
      height: 120px;
      background: #fafafa;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;

      img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
    }

    .item-details {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      justify-content: center;
    }

    .item-title {
      font-size: 1.05rem;
      font-weight: 600;
      color: #111;
      text-decoration: none;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      transition: color 0.2s;

      &:hover {
        color: #667eea;
      }
    }

    .item-category {
      font-size: 0.85rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #999;
      font-weight: 600;
    }

    .item-price {
      font-size: 0.95rem;
      color: #666;
      font-weight: 500;
    }

    .item-actions {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 1rem;
      justify-content: space-between;
    }

    .quantity-controls {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.375rem;
      background: #f5f5f5;
      border-radius: 10px;
    }

    .qty-btn {
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s;
      color: #111;

      &:hover:not(:disabled) {
        background: #111;
        color: white;
      }

      &:disabled {
        opacity: 0.3;
        cursor: not-allowed;
      }
    }

    .quantity-value {
      font-size: 1rem;
      font-weight: 700;
      color: #111;
      min-width: 32px;
      text-align: center;
    }

    .item-total {
      font-size: 1.5rem;
      font-weight: 800;
      color: #111;
    }

    .btn-remove {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      background: transparent;
      border: none;
      color: #999;
      cursor: pointer;
      border-radius: 10px;
      transition: all 0.2s;

      &:hover {
        background: #fee;
        color: #ff3b30;
      }
    }

    @media (max-width: 768px) {
      .cart-item {
        grid-template-columns: 80px 1fr;
        gap: 1rem;
      }

      .item-image {
        width: 80px;
        height: 80px;
      }

      .item-actions {
        grid-column: 1 / -1;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
      }
    }
  `]
})
export class CartItemComponent {
  @Input({ required: true }) item!: CartItem;
  @Output() quantityChange = new EventEmitter<number>();
  @Output() remove = new EventEmitter<void>();

  onIncrement(): void {
    this.quantityChange.emit(this.item.quantity + 1);
  }

  onDecrement(): void {
    if (this.item.quantity > 1) {
      this.quantityChange.emit(this.item.quantity - 1);
    }
  }

  onRemove(): void {
    this.remove.emit();
  }
}
