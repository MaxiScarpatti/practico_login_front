import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators
} from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

function passwordMatchValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const password = control.get('new_password')?.value;
    const confirmPassword = control.get('confirm_password')?.value;

    if (password && confirmPassword && password !== confirmPassword) {
      return { passwordMismatch: true };
    }

    return null;
  };
}

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.css'
})
export class ResetPassword {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);
  private router = inject(Router);

  loading = false;
  successMessage = '';
  errorMessage = '';

  resetForm: FormGroup = this.fb.group(
    {
      email: ['', [Validators.required, Validators.email]],
      otp: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6)]],
      new_password: ['', [Validators.required, Validators.minLength(8)]],
      confirm_password: ['', [Validators.required]]
    },
    { validators: passwordMatchValidator() }
  );

  onSubmit() {
    this.successMessage = '';
    this.errorMessage = '';

    if (this.resetForm.invalid) {
      this.resetForm.markAllAsTouched();
      this.errorMessage = 'Completá los campos correctamente.';
      return;
    }

    this.loading = true;

    const { email, otp, new_password } = this.resetForm.value;

    this.http.post<any>('http://127.0.0.1:8000/api/reset-password/', {
      email,
      otp,
      new_password
    }).subscribe({
      next: (response) => {
        this.loading = false;
        this.successMessage = response.message || 'Contraseña actualizada correctamente.';
        this.resetForm.reset();

        setTimeout(() => {
          this.router.navigate(['/']);
        }, 1800);
      },
      error: (error) => {
        console.error('Reset password error:', error);
        this.loading = false;

        const backendError = error?.error?.error;
        this.errorMessage = Array.isArray(backendError)
          ? backendError.join(' ')
          : backendError || 'No se pudo actualizar la contraseña.';
      }
    });
  }

  get email() {
    return this.resetForm.get('email');
  }

  get otp() {
    return this.resetForm.get('otp');
  }

  get newPassword() {
    return this.resetForm.get('new_password');
  }

  get confirmPassword() {
    return this.resetForm.get('confirm_password');
  }
}
