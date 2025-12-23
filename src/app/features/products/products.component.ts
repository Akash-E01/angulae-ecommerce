import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FakestoreApiService } from '../../core/api/fakestore-api.service';
import { Product } from '../../core/models/product.model';
import { ProductCardComponent } from './product-card.component';
import { LoaderComponent } from '../../shared/components/loader.component';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ProductCardComponent, LoaderComponent],
  template: `
    <div class="products-page">
      <div class="products-container">
        <div class="products-header">
          <h1>Discover Products</h1>
          <p>Explore our curated collection</p>
        </div>

        <div class="filters">
          <button 
            class="filter-btn" 
            [class.active]="selectedCategory() === null"
            (click)="selectCategory(null)"
          >
            All Products
          </button>
          @for (category of categories(); track category) {
            <button 
              class="filter-btn" 
              [class.active]="selectedCategory() === category"
              (click)="selectCategory(category)"
            >
              {{ formatCategory(category) }}
            </button>
          }
        </div>

        @if (loading()) {
          <app-loader />
        } @else if (error()) {
          <div class="error-state">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="32" r="30" stroke="#ff3b30" stroke-width="4"/>
              <path d="M32 20V36M32 44V44.01" stroke="#ff3b30" stroke-width="4" stroke-linecap="round"/>
            </svg>
            <h2>Oops! Something went wrong</h2>
            <p>{{ error() }}</p>
            <button class="btn-retry" (click)="loadData()">Try Again</button>
          </div>
        } @else if (filteredProducts().length === 0) {
          <div class="empty-state">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
              <rect x="12" y="16" width="40" height="40" rx="4" stroke="#999" stroke-width="3"/>
              <path d="M28 32L32 36L36 32M32 24V36" stroke="#999" stroke-width="3" stroke-linecap="round"/>
            </svg>
            <h2>No products found</h2>
            <p>Try adjusting your filters</p>
          </div>
        } @else {
          <div class="products-grid">
            @for (product of filteredProducts(); track product.id) {
              <app-product-card [product]="product" />
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .products-page {
      min-height: calc(100vh - 72px);
      background: #fafafa;
      padding: 3rem 2rem;
    }

    .products-container {
      max-width: 1400px;
      margin: 0 auto;
    }

    .products-header {
      text-align: center;
      margin-bottom: 3rem;
      animation: fadeInUp 0.6s ease-out;

      h1 {
        font-size: 3rem;
        font-weight: 800;
        color: #111;
        margin: 0 0 0.5rem;
        letter-spacing: -0.03em;
      }

      p {
        font-size: 1.25rem;
        color: #666;
        margin: 0;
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

    .filters {
      display: flex;
      gap: 1rem;
      margin-bottom: 3rem;
      flex-wrap: wrap;
      justify-content: center;
      animation: fadeInUp 0.6s ease-out 0.1s both;
    }

    .filter-btn {
      padding: 0.75rem 1.5rem;
      background: white;
      border: 2px solid #e5e5e5;
      border-radius: 100px;
      color: #666;
      font-weight: 600;
      font-size: 0.95rem;
      cursor: pointer;
      transition: all 0.2s;
      text-transform: capitalize;

      &:hover {
        border-color: #111;
        color: #111;
        transform: translateY(-2px);
      }

      &.active {
        background: #111;
        border-color: #111;
        color: white;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      }
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 2rem;
      animation: fadeIn 0.6s ease-out 0.2s both;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .error-state,
    .empty-state {
      text-align: center;
      padding: 4rem 2rem;
      animation: fadeInUp 0.6s ease-out;

      svg {
        margin-bottom: 2rem;
        opacity: 0.6;
      }

      h2 {
        font-size: 1.75rem;
        font-weight: 700;
        color: #111;
        margin: 0 0 0.75rem;
      }

      p {
        font-size: 1.1rem;
        color: #666;
        margin: 0;
      }
    }

    .btn-retry {
      margin-top: 2rem;
      padding: 0.875rem 2rem;
      background: #111;
      color: white;
      border: none;
      border-radius: 12px;
      font-weight: 600;
      font-size: 1rem;
      cursor: pointer;
      transition: all 0.2s;

      &:hover {
        background: #333;
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
      }
    }

    @media (max-width: 1024px) {
      .products-grid {
        grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
        gap: 1.5rem;
      }
    }

    @media (max-width: 768px) {
      .products-page {
        padding: 2rem 1rem;
      }

      .products-header h1 {
        font-size: 2rem;
      }

      .products-grid {
        grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
        gap: 1rem;
      }
    }
  `]
})
export class ProductsComponent implements OnInit {
  private api = inject(FakestoreApiService);
  private route = inject(ActivatedRoute);

  products = signal<Product[]>([]);
  categories = signal<string[]>([]);
  selectedCategory = signal<string | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);

  filteredProducts = signal<Product[]>([]);

  ngOnInit(): void {
    this.loadData();
    
    // Listen to query params for category filter
    this.route.queryParams.subscribe(params => {
      if (params['category']) {
        this.selectCategory(params['category']);
      }
    });
  }

  loadData(): void {
    this.loading.set(true);
    this.error.set(null);

    // Load categories
    this.api.getCategories().subscribe({
      next: (cats) => this.categories.set(cats),
      error: (err) => console.error('Error loading categories:', err)
    });

    // Load products
    this.api.getProducts().subscribe({
      next: (prods) => {
        this.products.set(prods);
        this.filterProducts();
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to load products. Please try again.');
        this.loading.set(false);
        console.error('Error loading products:', err);
      }
    });
  }

  selectCategory(category: string | null): void {
    this.selectedCategory.set(category);
    this.filterProducts();
  }

  filterProducts(): void {
    const category = this.selectedCategory();
    if (!category) {
      this.filteredProducts.set(this.products());
    } else {
      this.filteredProducts.set(
        this.products().filter(p => p.category === category)
      );
    }
  }

  formatCategory(category: string): string {
    return category.split(' ').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  }
}
