import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../core/api/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="login-page">
      <div class="login-container">
        <div class="login-card">
          <div class="login-header">
            <div class="logo">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <rect width="48" height="48" rx="12" fill="#111"/>
                <path d="M15 24L21 30L33 18" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <h1>Welcome Back</h1>
            <p>Sign in to continue shopping</p>
          </div>

          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="login-form">
            <div class="form-group">
              <label for="username">Username</label>
              <input
                id="username"
                type="text"
                formControlName="username"
                placeholder="Enter your username"
                [class.error]="loginForm.get('username')?.invalid && loginForm.get('username')?.touched"
              />
              @if (loginForm.get('username')?.invalid && loginForm.get('username')?.touched) {
                <span class="error-message">Username is required</span>
              }
            </div>

            <div class="form-group">
              <label for="password">Password</label>
              <input
                id="password"
                type="password"
                formControlName="password"
                placeholder="Enter your password"
                [class.error]="loginForm.get('password')?.invalid && loginForm.get('password')?.touched"
              />
              @if (loginForm.get('password')?.invalid && loginForm.get('password')?.touched) {
                <span class="error-message">Password is required</span>
              }
            </div>

            @if (errorMessage) {
              <div class="alert-error">
                {{ errorMessage }}
              </div>
            }

            <button type="submit" class="btn-primary" [disabled]="loading || loginForm.invalid">
              @if (loading) {
                <span class="loading-spinner"></span>
                <span>Signing in...</span>
              } @else {
                <span>Sign In</span>
              }
            </button>
          </form>

          <div class="login-footer">
            <div class="demo-credentials">
              <p class="demo-title">Demo Credentials:</p>
              <p class="demo-text">Username: <strong>mor_2314</strong></p>
              <p class="demo-text">Password: <strong>83r5^_</strong></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 2rem;
    }

    .login-container {
      width: 100%;
      max-width: 440px;
    }

    .login-card {
      background: white;
      border-radius: 24px;
      padding: 3rem;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      animation: slideUp 0.5s ease-out;
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .login-header {
      text-align: center;
      margin-bottom: 2.5rem;

      .logo {
        display: inline-flex;
        margin-bottom: 1.5rem;
        animation: fadeIn 0.6s ease-out 0.2s both;
      }

      h1 {
        font-size: 2rem;
        font-weight: 700;
        color: #111;
        margin: 0 0 0.5rem;
        letter-spacing: -0.02em;
        animation: fadeIn 0.6s ease-out 0.3s both;
      }

      p {
        color: #666;
        font-size: 1rem;
        margin: 0;
        animation: fadeIn 0.6s ease-out 0.4s both;
      }
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .login-form {
      animation: fadeIn 0.6s ease-out 0.5s both;
    }

    .form-group {
      margin-bottom: 1.5rem;

      label {
        display: block;
        font-weight: 600;
        font-size: 0.9rem;
        color: #333;
        margin-bottom: 0.5rem;
      }

      input {
        width: 100%;
        padding: 0.875rem 1rem;
        border: 2px solid #e5e5e5;
        border-radius: 12px;
        font-size: 1rem;
        transition: all 0.2s;
        background: #fafafa;

        &:focus {
          outline: none;
          border-color: #667eea;
          background: white;
        }

        &.error {
          border-color: #ff3b30;
        }

        &::placeholder {
          color: #999;
        }
      }
    }

    .error-message {
      display: block;
      color: #ff3b30;
      font-size: 0.85rem;
      margin-top: 0.5rem;
    }

    .alert-error {
      padding: 1rem;
      background: #fff5f5;
      border: 1px solid #fed7d7;
      border-radius: 12px;
      color: #c53030;
      font-size: 0.9rem;
      margin-bottom: 1.5rem;
    }

    .btn-primary {
      width: 100%;
      padding: 1rem;
      background: #111;
      color: white;
      border: none;
      border-radius: 12px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;

      &:hover:not(:disabled) {
        background: #333;
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
      }

      &:active:not(:disabled) {
        transform: translateY(0);
      }

      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }

    .loading-spinner {
      width: 16px;
      height: 16px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .login-footer {
      margin-top: 2rem;
      padding-top: 2rem;
      border-top: 1px solid #e5e5e5;
      animation: fadeIn 0.6s ease-out 0.6s both;
    }

    .demo-credentials {
      text-align: center;

      .demo-title {
        font-size: 0.85rem;
        color: #999;
        margin: 0 0 0.75rem;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        font-weight: 600;
      }

      .demo-text {
        font-size: 0.9rem;
        color: #666;
        margin: 0.25rem 0;

        strong {
          color: #111;
          font-weight: 600;
        }
      }
    }

    @media (max-width: 640px) {
      .login-page {
        padding: 1rem;
      }

      .login-card {
        padding: 2rem;
      }
    }
  `]
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  loginForm: FormGroup;
  loading = false;
  errorMessage = '';

  constructor() {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.authService.login(this.loginForm.value).subscribe({
      next: () => {
        const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/products';
        this.router.navigate([returnUrl]);
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = 'Invalid username or password. Please try again.';
        console.error('Login error:', error);
      }
    });
  }
}
