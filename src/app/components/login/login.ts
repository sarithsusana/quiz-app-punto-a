import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth'; // ← Cambiado a 'auth'
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    if (!this.username || !this.password) {
      this.errorMessage = 'Por favor, complete todos los campos';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.login(this.username, this.password).subscribe({
      next: (response: any) => {  // ← Agregado ': any'
        this.isLoading = false;
        if (response.success) {
          this.router.navigate(['/profile']);
        } else {
          this.errorMessage = response.message;
        }
      },
      error: (error: any) => {  // ← Agregado ': any'
        this.isLoading = false;
        this.errorMessage = 'Error de conexión con el servidor';
        console.error('Login error:', error);
      }
    });
  }
}