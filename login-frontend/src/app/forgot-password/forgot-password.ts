import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css'
})
export class ForgotPassword {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);

  loading = false;
  successMessage = '';
  errorMessage = '';

  forgotForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]]
  });

  onSubmit() {
    this.successMessage = '';
    this.errorMessage = '';

    if (this.forgotForm.invalid) {
      this.forgotForm.markAllAsTouched();
      this.errorMessage = 'Ingresá un email válido.';
      return;
    }

    this.loading = true;

    this.http.post<any>('http://127.0.0.1:8000/api/forgot-password/', this.forgotForm.value).subscribe({
      next: (response) => {
        this.loading = false;
        this.successMessage = response.message || 'OTP generado correctamente. Revisá la consola del backend.';
      },
      error: (error) => {
        console.error(error);
        this.loading = false;
        this.errorMessage = error?.error?.error || 'No se pudo generar el OTP.';
      }
    });
  }

  get email() {
    return this.forgotForm.get('email');
  }
}