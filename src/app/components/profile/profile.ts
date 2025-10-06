import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth'; // ← Cambiado a 'auth'
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class ProfileComponent implements OnInit {
  userInfo: any = null;
  isLoading: boolean = true;
  errorMessage: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.loadUserInfo();
  }

  loadUserInfo(): void {
    this.isLoading = true;
    
    this.authService.getPersonalInfo().subscribe({
      next: (response: any) => {  // ← Agregado ': any'
        this.isLoading = false;
        if (response.success) {
          this.userInfo = response.data;
        } else {
          this.errorMessage = response.message;
        }
      },
      error: (error: any) => {  // ← Agregado ': any'
        this.isLoading = false;
        this.errorMessage = 'Error al cargar la información';
        console.error('Profile error:', error);
      }
    });
  }

  logout(): void {
    this.authService.logout();
  }
}