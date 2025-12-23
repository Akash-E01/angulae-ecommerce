import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Product } from '../../core/models/product.model';
import { CartService } from '../../core/api/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="product-card">
      <a [routerLink]="['/products', product.id]" class="product-image">
        <img [src]="product.image" [alt]="product.title" />
      </a>
      
      <div class="product-info">
        <span class="product-category">{{ product.category }}</span>
        <a [routerLink]="['/products', product.id]" class="product-title">
          {{ product.title }}
        </a>
        
        <div class="product-rating">
          <div class="stars">
            @for (star of [1,2,3,4,5]; track star) {
              <svg 
                width="16" 
                height="16" 
                viewBox="0 0 16 16" 
                [class.filled]="star <= product.rating.rate"
              >
                <path d="M8 1L10.163 5.38L15 6.12L11.5 9.545L12.326 14.36L8 12.06L3.674 14.36L4.5 9.545L1 6.12L5.837 5.38L8 1Z" 
                  [attr.fill]="star <= product.rating.rate ? 'currentColor' : 'none'"
                  stroke="currentColor" 
                  stroke-width="1.5" 
                  stroke-linecap="round" 
                  stroke-linejoin="round"
                />
              </svg>
            }
          </div>
          <span class="rating-text">{{ product.rating.rate }} ({{ product.rating.count }})</span>
        </div>

        <div class="product-footer">
          <span class="product-price">\${{ product.price.toFixed(2) }}</span>
          <button 
            class="btn-add-cart" 
            (click)="addToCart($event)"
            [class.in-cart]="isInCart()"
          >
            @if (isInCart()) {
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M13.3333 4L6 11.3333L2.66666 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>Added</span>
            } @else {
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 3.33334V12.6667M3.33333 8H12.6667" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>Add</span>
            }
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .product-card {
      background: white;
      border-radius: 16px;
      overflow: hidden;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      border: 1px solid #f0f0f0;
      display: flex;
      flex-direction: column;

      &:hover {
        transform: translateY(-4px);
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12);
        border-color: #e0e0e0;
      }
    }

    .product-image {
      position: relative;
      width: 100%;
      padding-top: 100%;
      background: #fafafa;
      overflow: hidden;
      display: block;

      img {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 70%;
        height: 70%;
        object-fit: contain;
        transition: transform 0.3s;
      }

      &:hover img {
        transform: translate(-50%, -50%) scale(1.05);
      }
    }

    .product-info {
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      flex: 1;
    }

    .product-category {
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #999;
      font-weight: 600;
    }

    .product-title {
      font-size: 0.95rem;
      font-weight: 600;
      color: #111;
      text-decoration: none;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      line-height: 1.4;
      min-height: 2.8em;
      transition: color 0.2s;

      &:hover {
        color: #667eea;
      }
    }

    .product-rating {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .stars {
      display: flex;
      gap: 2px;

      svg {
        color: #fbbf24;
        
        &.filled {
          color: #fbbf24;
        }
      }
    }

    .rating-text {
      font-size: 0.85rem;
      color: #666;
    }

    .product-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: auto;
      padding-top: 0.75rem;
      border-top: 1px solid #f0f0f0;
    }

    .product-price {
      font-size: 1.25rem;
      font-weight: 700;
      color: #111;
    }

    .btn-add-cart {
      display: flex;
      align-items: center;
      gap: 0.375rem;
      padding: 0.5rem 1rem;
      background: #111;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 0.875rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;

      &:hover {
        background: #333;
        transform: translateY(-1px);
      }

      &:active {
        transform: translateY(0);
      }

      &.in-cart {
        background: #10b981;

        &:hover {
          background: #059669;
        }
      }
    }
  `]
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  private cartService = inject(CartService);

  addToCart(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.cartService.addToCart(this.product, 1);
  }

  isInCart(): boolean {
    return this.cartService.isInCart(this.product.id);
  }
}
