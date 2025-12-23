import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { FakestoreApiService } from './fakestore-api.service';
import { LoginRequest, LoginResponse } from '../models/user.model';
import { StorageUtil } from '../utils/storage';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuthenticatedSignal = signal<boolean>(!!StorageUtil.getToken());
  readonly isAuthenticated = this.isAuthenticatedSignal.asReadonly();

  constructor(
    private api: FakestoreApiService,
    private router: Router
  ) {}

  /**
   * Login user
   */
  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.api.login(credentials).pipe(
      tap(response => {
        StorageUtil.saveToken(response.token);
        this.isAuthenticatedSignal.set(true);
      })
    );
  }

  /**
   * Logout user
   */
  logout(): void {
    StorageUtil.removeToken();
    StorageUtil.clearUser();
    this.isAuthenticatedSignal.set(false);
    this.router.navigate(['/login']);
  }

  /**
   * Check if user is authenticated
   */
  checkAuth(): boolean {
    const token = StorageUtil.getToken();
    this.isAuthenticatedSignal.set(!!token);
    return !!token;
  }
}
