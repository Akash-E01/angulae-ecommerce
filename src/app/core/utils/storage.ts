/**
 * Utility class for localStorage operations
 */
export class StorageUtil {
  private static readonly AUTH_TOKEN_KEY = 'auth_token';
  private static readonly CART_KEY = 'cart_items';
  private static readonly USER_KEY = 'current_user';

  /**
   * Save authentication token
   */
  static saveToken(token: string): void {
    localStorage.setItem(this.AUTH_TOKEN_KEY, token);
  }

  /**
   * Get authentication token
   */
  static getToken(): string | null {
    return localStorage.getItem(this.AUTH_TOKEN_KEY);
  }

  /**
   * Remove authentication token
   */
  static removeToken(): void {
    localStorage.removeItem(this.AUTH_TOKEN_KEY);
  }

  /**
   * Save cart items
   */
  static saveCart(cart: any): void {
    localStorage.setItem(this.CART_KEY, JSON.stringify(cart));
  }

  /**
   * Get cart items
   */
  static getCart(): any | null {
    const cart = localStorage.getItem(this.CART_KEY);
    return cart ? JSON.parse(cart) : null;
  }

  /**
   * Clear cart
   */
  static clearCart(): void {
    localStorage.removeItem(this.CART_KEY);
  }

  /**
   * Save user data
   */
  static saveUser(user: any): void {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }

  /**
   * Get user data
   */
  static getUser(): any | null {
    const user = localStorage.getItem(this.USER_KEY);
    return user ? JSON.parse(user) : null;
  }

  /**
   * Clear user data
   */
  static clearUser(): void {
    localStorage.removeItem(this.USER_KEY);
  }

  /**
   * Clear all storage
   */
  static clearAll(): void {
    localStorage.clear();
  }
}
