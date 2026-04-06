import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);
  private router = inject(Router);

  errorMessage = '';
  loading = false;

  loginForm: FormGroup = this.fb.group({
    username: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(8)]],
    rememberMe: [false]
  });

  onSubmit() {
    this.errorMessage = '';

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.errorMessage = 'Completá los campos correctamente.';
      return;
    }

    this.loading = true;

    const { username, password, rememberMe } = this.loginForm.value;

    this.http.post<any>('http://127.0.0.1:8000/api/login/', { username, password }).subscribe({
      next: (response) => {
        const storage = rememberMe ? localStorage : sessionStorage;

        localStorage.removeItem('access');
        localStorage.removeItem('refresh');
        localStorage.removeItem('user');
        sessionStorage.removeItem('access');
        sessionStorage.removeItem('refresh');
        sessionStorage.removeItem('user');

        storage.setItem('access', response.access);
        storage.setItem('refresh', response.refresh);
        storage.setItem('user', JSON.stringify(response.user));

        this.loading = false;
        this.router.navigate(['/home']);
      },
      error: (error) => {
  console.error('Login failed', error);
  this.loading = false;

  if (error.status === 401) {
    this.errorMessage = 'Credenciales incorrectas. Verificá usuario y contraseña.';
  } else {
    this.errorMessage = 'No se pudo iniciar sesión.';
  }
}
    });
  }

  get username() {
    return this.loginForm.get('username');
  }

  get password() {
    return this.loginForm.get('password');
  }
}