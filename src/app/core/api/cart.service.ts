import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/product.model';
import { CartItem, Cart } from '../models/cart.model';
import { StorageUtil } from '../utils/storage';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  // Signals for reactive state
  private itemsSignal = signal<CartItem[]>(this.loadCartFromStorage());

  // Computed values
  readonly items = this.itemsSignal.asReadonly();
  
  readonly itemCount = computed(() => 
    this.itemsSignal().reduce((count, item) => count + item.quantity, 0)
  );

  readonly subtotal = computed(() => 
    this.itemsSignal().reduce((sum, item) => sum + (item.product.price * item.quantity), 0)
  );

  readonly cart = computed<Cart>(() => ({
    items: this.itemsSignal(),
    subtotal: this.subtotal(),
    itemCount: this.itemCount()
  }));

  constructor() {
    // Save cart to localStorage whenever it changes
    this.setupAutoSave();
  }

  /**
   * Add product to cart or increase quantity if already exists
   */
  addToCart(product: Product, quantity: number = 1): void {
    const currentItems = this.itemsSignal();
    const existingItemIndex = currentItems.findIndex(item => item.product.id === product.id);

    if (existingItemIndex !== -1) {
      // Update quantity of existing item
      const updatedItems = [...currentItems];
      updatedItems[existingItemIndex] = {
        ...updatedItems[existingItemIndex],
        quantity: updatedItems[existingItemIndex].quantity + quantity
      };
      this.itemsSignal.set(updatedItems);
    } else {
      // Add new item
      this.itemsSignal.set([...currentItems, { product, quantity }]);
    }
  }

  /**
   * Remove product from cart
   */
  removeFromCart(productId: number): void {
    this.itemsSignal.update(items => items.filter(item => item.product.id !== productId));
  }

  /**
   * Update quantity of a cart item
   */
  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    this.itemsSignal.update(items =>
      items.map(item =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      )
    );
  }

  /**
   * Clear all items from cart
   */
  clearCart(): void {
    this.itemsSignal.set([]);
  }

  /**
   * Check if product is in cart
   */
  isInCart(productId: number): boolean {
    return this.itemsSignal().some(item => item.product.id === productId);
  }

  /**
   * Get quantity of a product in cart
   */
  getProductQuantity(productId: number): number {
    const item = this.itemsSignal().find(item => item.product.id === productId);
    return item ? item.quantity : 0;
  }

  /**
   * Load cart from localStorage
   */
  private loadCartFromStorage(): CartItem[] {
    const savedCart = StorageUtil.getCart();
    return savedCart || [];
  }

  /**
   * Setup auto-save to localStorage
   */
  private setupAutoSave(): void {
    // This is a simple implementation. In a real app, you might want to use effect()
    // or subscribe to changes more elegantly
    setInterval(() => {
      StorageUtil.saveCart(this.itemsSignal());
    }, 1000);
  }

  /**
   * Save cart immediately
   */
  saveCart(): void {
    StorageUtil.saveCart(this.itemsSignal());
  }
}
