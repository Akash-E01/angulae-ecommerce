import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FakestoreApiService } from '../../core/api/fakestore-api.service';
import { CartService } from '../../core/api/cart.service';
import { Product } from '../../core/models/product.model';
import { LoaderComponent } from '../../shared/components/loader.component';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, LoaderComponent],
  template: `
    <div class="product-detail-page">
      @if (loading()) {
        <app-loader />
      } @else if (error()) {
        <div class="error-state">
          <h2>Product Not Found</h2>
          <p>{{ error() }}</p>
          <a routerLink="/products" class="btn-back">Back to Products</a>
        </div>
      } @else if (product()) {
        <div class="product-detail-container">
          <button class="btn-back-nav" (click)="goBack()">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Back
          </button>

          <div class="product-detail-grid">
            <div class="product-image-section">
              <div class="product-image">
                <img [src]="product()!.image" [alt]="product()!.title" />
              </div>
            </div>

            <div class="product-info-section">
              <span class="product-category">{{ product()!.category }}</span>
              <h1 class="product-title">{{ product()!.title }}</h1>
              
              <div class="product-rating">
                <div class="stars">
                  @for (star of [1,2,3,4,5]; track star) {
                    <svg 
                      width="20" 
                      height="20" 
                      viewBox="0 0 20 20" 
                      [class.filled]="star <= product()!.rating.rate"
                    >
                      <path d="M10 1L12.9389 7.0251L19.5106 7.95491L14.755 12.5999L15.8779 19.0902L10 15.9L4.12215 19.0902L5.24501 12.5999L0.489435 7.95491L7.06107 7.0251L10 1Z" 
                        [attr.fill]="star <= product()!.rating.rate ? 'currentColor' : 'none'"
                        stroke="currentColor" 
                        stroke-width="1.5"
                      />
                    </svg>
                  }
                </div>
                <span class="rating-text">
                  {{ product()!.rating.rate }} ({{ product()!.rating.count }} reviews)
                </span>
              </div>

              <div class="product-price-section">
                <span class="product-price">\${{ product()!.price.toFixed(2) }}</span>
                <span class="stock-badge">In Stock</span>
              </div>

              <p class="product-description">{{ product()!.description }}</p>

              <div class="quantity-selector">
                <label>Quantity</label>
                <div class="quantity-controls">
                  <button 
                    class="qty-btn" 
                    (click)="decrementQuantity()"
                    [disabled]="quantity() <= 1"
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3.33334 8H12.6667" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                  </button>
                  <span class="quantity-value">{{ quantity() }}</span>
                  <button class="qty-btn" (click)="incrementQuantity()">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M8 3.33334V12.6667M3.33334 8H12.6667" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                  </button>
                </div>
              </div>

              <div class="action-buttons">
                <button 
                  class="btn-add-cart" 
                  (click)="addToCart()"
                  [disabled]="addingToCart()"
                >
                  @if (addingToCart()) {
                    <span class="loading-spinner"></span>
                    <span>Adding...</span>
                  } @else {
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M7 18C7.55228 18 8 17.5523 8 17C8 16.4477 7.55228 16 7 16C6.44772 16 6 16.4477 6 17C6 17.5523 6.44772 18 7 18Z" stroke="currentColor" stroke-width="2"/>
                      <path d="M16 18C16.5523 18 17 17.5523 17 17C17 16.4477 16.5523 16 16 16C15.4477 16 15 16.4477 15 17C15 17.5523 15.4477 18 16 18Z" stroke="currentColor" stroke-width="2"/>
                      <path d="M1 1H4L6.68 13.39C6.77144 13.8504 7.02191 14.264 7.38755 14.5583C7.75318 14.8526 8.2107 15.009 8.68 15H15.4C15.8693 15.009 16.3268 14.8526 16.6925 14.5583C17.0581 14.264 17.3086 13.8504 17.4 13.39L19 6H5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span>Add to Cart</span>
                  }
                </button>
                <a routerLink="/cart" class="btn-view-cart">View Cart</a>
              </div>

              @if (showAddedMessage()) {
                <div class="success-message">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M16.6667 5L7.50004 14.1667L3.33337 10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                  <span>Added to cart successfully!</span>
                </div>
              }
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .product-detail-page {
      min-height: calc(100vh - 72px);
      background: #fafafa;
      padding: 2rem;
    }

    .product-detail-container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .btn-back-nav {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.25rem;
      background: white;
      border: 1px solid #e5e5e5;
      border-radius: 12px;
      color: #666;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      margin-bottom: 2rem;

      &:hover {
        border-color: #111;
        color: #111;
        transform: translateX(-4px);
      }
    }

    .product-detail-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      background: white;
      border-radius: 24px;
      padding: 3rem;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
      animation: fadeInUp 0.6s ease-out;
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

    .product-image-section {
      position: sticky;
      top: 100px;
      height: fit-content;
    }

    .product-image {
      background: #fafafa;
      border-radius: 16px;
      padding: 3rem;
      display: flex;
      align-items: center;
      justify-content: center;
      aspect-ratio: 1;

      img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        animation: zoomIn 0.6s ease-out 0.2s both;
      }
    }

    @keyframes zoomIn {
      from {
        opacity: 0;
        transform: scale(0.9);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }

    .product-info-section {
      animation: fadeIn 0.6s ease-out 0.3s both;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .product-category {
      display: inline-block;
      padding: 0.5rem 1rem;
      background: #f0f0f0;
      border-radius: 100px;
      font-size: 0.85rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #666;
      font-weight: 700;
      margin-bottom: 1.5rem;
    }

    .product-title {
      font-size: 2.5rem;
      font-weight: 800;
      color: #111;
      margin: 0 0 1.5rem;
      line-height: 1.2;
      letter-spacing: -0.02em;
    }

    .product-rating {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 2rem;
    }

    .stars {
      display: flex;
      gap: 4px;

      svg {
        color: #fbbf24;
      }
    }

    .rating-text {
      font-size: 0.95rem;
      color: #666;
      font-weight: 600;
    }

    .product-price-section {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 2rem;
      padding: 1.5rem 0;
      border-top: 2px solid #f0f0f0;
      border-bottom: 2px solid #f0f0f0;
    }

    .product-price {
      font-size: 3rem;
      font-weight: 800;
      color: #111;
    }

    .stock-badge {
      padding: 0.5rem 1rem;
      background: #d1fae5;
      color: #065f46;
      border-radius: 8px;
      font-size: 0.85rem;
      font-weight: 700;
    }

    .product-description {
      font-size: 1.05rem;
      line-height: 1.7;
      color: #555;
      margin-bottom: 2rem;
    }

    .quantity-selector {
      margin-bottom: 2rem;

      label {
        display: block;
        font-weight: 700;
        color: #111;
        margin-bottom: 0.75rem;
        font-size: 0.95rem;
      }
    }

    .quantity-controls {
      display: inline-flex;
      align-items: center;
      gap: 1rem;
      padding: 0.5rem;
      background: #f5f5f5;
      border-radius: 12px;
    }

    .qty-btn {
      width: 36px;
      height: 36px;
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
      font-size: 1.25rem;
      font-weight: 700;
      color: #111;
      min-width: 40px;
      text-align: center;
    }

    .action-buttons {
      display: flex;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .btn-add-cart {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
      padding: 1.25rem;
      background: #111;
      color: white;
      border: none;
      border-radius: 12px;
      font-size: 1.05rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s;

      &:hover:not(:disabled) {
        background: #333;
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
      }

      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }

    .btn-view-cart {
      padding: 1.25rem 2rem;
      background: white;
      color: #111;
      border: 2px solid #111;
      border-radius: 12px;
      font-size: 1.05rem;
      font-weight: 700;
      text-decoration: none;
      display: flex;
      align-items: center;
      transition: all 0.2s;

      &:hover {
        background: #111;
        color: white;
        transform: translateY(-2px);
      }
    }

    .loading-spinner {
      width: 20px;
      height: 20px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .success-message {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 1rem;
      background: #d1fae5;
      border: 2px solid #10b981;
      border-radius: 12px;
      color: #065f46;
      font-weight: 600;
      animation: slideDown 0.3s ease-out;

      svg {
        color: #10b981;
      }
    }

    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .error-state {
      text-align: center;
      padding: 4rem 2rem;

      h2 {
        font-size: 2rem;
        color: #111;
        margin-bottom: 1rem;
      }

      p {
        color: #666;
        margin-bottom: 2rem;
      }
    }

    .btn-back {
      display: inline-block;
      padding: 1rem 2rem;
      background: #111;
      color: white;
      text-decoration: none;
      border-radius: 12px;
      font-weight: 600;
      transition: all 0.2s;

      &:hover {
        background: #333;
        transform: translateY(-2px);
      }
    }

    @media (max-width: 1024px) {
      .product-detail-grid {
        grid-template-columns: 1fr;
        gap: 2rem;
        padding: 2rem;
      }

      .product-image-section {
        position: static;
      }

      .product-title {
        font-size: 2rem;
      }

      .product-price {
        font-size: 2.5rem;
      }
    }

    @media (max-width: 640px) {
      .product-detail-page {
        padding: 1rem;
      }

      .product-detail-grid {
        padding: 1.5rem;
      }

      .action-buttons {
        flex-direction: column;
      }

      .btn-view-cart {
        justify-content: center;
      }
    }
  `]
})
export class ProductDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private api = inject(FakestoreApiService);
  private cartService = inject(CartService);

  product = signal<Product | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);
  quantity = signal(1);
  addingToCart = signal(false);
  showAddedMessage = signal(false);

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      this.loadProduct(id);
    });
  }

  loadProduct(id: number): void {
    this.loading.set(true);
    this.error.set(null);

    this.api.getProduct(id).subscribe({
      next: (product) => {
        this.product.set(product);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Product not found');
        this.loading.set(false);
        console.error('Error loading product:', err);
      }
    });
  }

  incrementQuantity(): void {
    this.quantity.update(q => q + 1);
  }

  decrementQuantity(): void {
    if (this.quantity() > 1) {
      this.quantity.update(q => q - 1);
    }
  }

  addToCart(): void {
    const prod = this.product();
    if (!prod) return;

    this.addingToCart.set(true);

    // Simulate a small delay for UX
    setTimeout(() => {
      this.cartService.addToCart(prod, this.quantity());
      this.addingToCart.set(false);
      this.showAddedMessage.set(true);

      // Hide message after 3 seconds
      setTimeout(() => {
        this.showAddedMessage.set(false);
      }, 3000);
    }, 500);
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }
}
