import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../core/api/cart.service';
import { CartItemComponent } from './cart-item.component';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule, CartItemComponent],
  template: `
    <div class="cart-page">
      <div class="cart-container">
        <div class="cart-header">
          <h1>Shopping Cart</h1>
          <span class="item-count">{{ cartService.itemCount() }} items</span>
        </div>

        @if (cartService.items().length === 0) {
          <div class="empty-cart">
            <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
              <circle cx="60" cy="60" r="58" stroke="#e5e5e5" stroke-width="4"/>
              <path d="M42 82C43.6569 82 45 80.6569 45 79C45 77.3431 43.6569 76 42 76C40.3431 76 39 77.3431 39 79C39 80.6569 40.3431 82 42 82Z" stroke="#999" stroke-width="4"/>
              <path d="M76 82C77.6569 82 79 80.6569 79 79C79 77.3431 77.6569 76 76 76C74.3431 76 73 77.3431 73 79C73 80.6569 74.3431 82 76 82Z" stroke="#999" stroke-width="4"/>
              <path d="M25 30H31L37.02 62.735C37.1914 63.6602 37.7047 64.4896 38.4563 65.0749C39.2079 65.6602 40.1459 65.9636 41.1 65.925H73.2C74.1541 65.9636 75.0921 65.6602 75.8437 65.0749C76.5953 64.4896 77.1086 63.6602 77.28 62.735L82 42H34" stroke="#999" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
              <line x1="50" y1="50" x2="70" y2="50" stroke="#999" stroke-width="4" stroke-linecap="round"/>
            </svg>
            <h2>Your cart is empty</h2>
            <p>Add some products to get started</p>
            <a routerLink="/products" class="btn-shop">Start Shopping</a>
          </div>
        } @else {
          <div class="cart-content">
            <div class="cart-items">
              @for (item of cartService.items(); track item.product.id) {
                <app-cart-item
                  [item]="item"
                  (quantityChange)="updateQuantity(item.product.id, $event)"
                  (remove)="removeItem(item.product.id)"
                />
              }
            </div>

            <div class="cart-summary">
              <div class="summary-card">
                <h2>Order Summary</h2>
                
                <div class="summary-rows">
                  <div class="summary-row">
                    <span>Subtotal ({{ cartService.itemCount() }} items)</span>
                    <span>\${{ cartService.subtotal().toFixed(2) }}</span>
                  </div>
                  <div class="summary-row">
                    <span>Shipping</span>
                    <span class="free">FREE</span>
                  </div>
                  <div class="summary-row">
                    <span>Tax</span>
                    <span>\${{ calculateTax().toFixed(2) }}</span>
                  </div>
                </div>

                <div class="summary-total">
                  <span>Total</span>
                  <span>\${{ calculateTotal().toFixed(2) }}</span>
                </div>

                <button class="btn-checkout">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M16.6667 5L7.50004 14.1667L3.33337 10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                  <span>Proceed to Checkout</span>
                </button>

                <button class="btn-continue" routerLink="/products">
                  Continue Shopping
                </button>

                <button class="btn-clear" (click)="clearCart()">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M2.25 4.5H3.75H15.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M6 4.5V3C6 2.60218 6.15804 2.22064 6.43934 1.93934C6.72064 1.65804 7.10218 1.5 7.5 1.5H10.5C10.8978 1.5 11.2794 1.65804 11.5607 1.93934C11.842 2.22064 12 2.60218 12 3V4.5M14.25 4.5V15C14.25 15.3978 14.092 15.7794 13.8107 16.0607C13.5294 16.342 13.1478 16.5 12.75 16.5H5.25C4.85218 16.5 4.47064 16.342 4.18934 16.0607C3.90804 15.7794 3.75 15.3978 3.75 15V4.5H14.25Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                  <span>Clear Cart</span>
                </button>
              </div>

              <div class="promo-banner">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M20 12V22H4V12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M22 7H2V12H22V7Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M12 22V7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M12 7H7.5C6.83696 7 6.20107 6.73661 5.73223 6.26777C5.26339 5.79893 5 5.16304 5 4.5C5 3.83696 5.26339 3.20107 5.73223 2.73223C6.20107 2.26339 6.83696 2 7.5 2C11 2 12 7 12 7Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M12 7H16.5C17.163 7 17.7989 6.73661 18.2678 6.26777C18.7366 5.79893 19 5.16304 19 4.5C19 3.83696 18.7366 3.20107 18.2678 2.73223C17.7989 2.26339 17.163 2 16.5 2C13 2 12 7 12 7Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <div>
                  <strong>Free Shipping</strong>
                  <p>On orders over $50</p>
                </div>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .cart-page {
      min-height: calc(100vh - 72px);
      background: #fafafa;
      padding: 3rem 2rem;
    }

    .cart-container {
      max-width: 1400px;
      margin: 0 auto;
    }

    .cart-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 3rem;
      animation: fadeInUp 0.6s ease-out;

      h1 {
        font-size: 2.5rem;
        font-weight: 800;
        color: #111;
        margin: 0;
        letter-spacing: -0.02em;
      }

      .item-count {
        font-size: 1.1rem;
        color: #666;
        font-weight: 600;
      }
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .empty-cart {
      text-align: center;
      padding: 6rem 2rem;
      background: white;
      border-radius: 24px;
      animation: fadeIn 0.6s ease-out;

      svg {
        margin-bottom: 2rem;
        opacity: 0.6;
      }

      h2 {
        font-size: 2rem;
        font-weight: 700;
        color: #111;
        margin: 0 0 0.75rem;
      }

      p {
        font-size: 1.1rem;
        color: #666;
        margin: 0 0 2rem;
      }
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .btn-shop {
      display: inline-flex;
      align-items: center;
      padding: 1rem 2.5rem;
      background: #111;
      color: white;
      text-decoration: none;
      border-radius: 12px;
      font-weight: 700;
      font-size: 1.05rem;
      transition: all 0.2s;

      &:hover {
        background: #333;
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
      }
    }

    .cart-content {
      display: grid;
      grid-template-columns: 1fr 400px;
      gap: 2rem;
      align-items: start;
      animation: fadeIn 0.6s ease-out;
    }

    .cart-items {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .cart-summary {
      position: sticky;
      top: 100px;
    }

    .summary-card {
      background: white;
      border-radius: 24px;
      padding: 2rem;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
      margin-bottom: 1.5rem;

      h2 {
        font-size: 1.5rem;
        font-weight: 700;
        color: #111;
        margin: 0 0 1.5rem;
      }
    }

    .summary-rows {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      padding-bottom: 1.5rem;
      border-bottom: 2px solid #f0f0f0;
    }

    .summary-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.95rem;
      color: #666;

      span:last-child {
        font-weight: 600;
        color: #111;
      }

      .free {
        color: #10b981;
        font-weight: 700;
      }
    }

    .summary-total {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.5rem 0;
      font-size: 1.5rem;
      font-weight: 800;
      color: #111;
    }

    .btn-checkout {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
      padding: 1.25rem;
      background: #111;
      color: white;
      border: none;
      border-radius: 12px;
      font-weight: 700;
      font-size: 1.05rem;
      cursor: pointer;
      transition: all 0.2s;
      margin-bottom: 1rem;

      &:hover {
        background: #333;
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
      }
    }

    .btn-continue {
      width: 100%;
      padding: 1rem;
      background: white;
      color: #111;
      border: 2px solid #e5e5e5;
      border-radius: 12px;
      font-weight: 600;
      font-size: 0.95rem;
      cursor: pointer;
      transition: all 0.2s;
      margin-bottom: 1rem;

      &:hover {
        border-color: #111;
        background: #fafafa;
      }
    }

    .btn-clear {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      padding: 0.875rem;
      background: transparent;
      color: #ff3b30;
      border: 2px solid #fee;
      border-radius: 12px;
      font-weight: 600;
      font-size: 0.9rem;
      cursor: pointer;
      transition: all 0.2s;

      &:hover {
        background: #fff5f5;
        border-color: #ff3b30;
      }
    }

    .promo-banner {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1.5rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 16px;
      color: white;

      svg {
        flex-shrink: 0;
      }

      strong {
        display: block;
        font-size: 1rem;
        margin-bottom: 0.25rem;
      }

      p {
        font-size: 0.85rem;
        opacity: 0.9;
        margin: 0;
      }
    }

    @media (max-width: 1024px) {
      .cart-content {
        grid-template-columns: 1fr;
      }

      .cart-summary {
        position: static;
      }
    }

    @media (max-width: 640px) {
      .cart-page {
        padding: 2rem 1rem;
      }

      .cart-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;

        h1 {
          font-size: 2rem;
        }
      }
    }
  `]
})
export class CartComponent {
  cartService = inject(CartService);

  updateQuantity(productId: number, quantity: number): void {
    this.cartService.updateQuantity(productId, quantity);
  }

  removeItem(productId: number): void {
    this.cartService.removeFromCart(productId);
  }

  clearCart(): void {
    if (confirm('Are you sure you want to clear your cart?')) {
      this.cartService.clearCart();
    }
  }

  calculateTax(): number {
    return this.cartService.subtotal() * 0.1; // 10% tax
  }

  calculateTotal(): number {
    return this.cartService.subtotal() + this.calculateTax();
  }
}
