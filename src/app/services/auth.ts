import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuthenticated = new BehaviorSubject<boolean>(this.hasToken());
  
  private users = [
    { username: 'usuario1', password: 'password123', cedula: '1234567890' },
    { username: 'admin', password: 'admin123', cedula: '0987654321' }
  ];

  private personalInfo = {
    '1234567890': {
      nombre: 'Sarith López',
      cedula: '1234567890',
      edad: 21,
      email: 'slopez19@udi.edu.co',
      telefono: '+1234567890',
      direccion: 'Calle 123, Ciudad',
      profesion: 'Ingeniera de Sistemas'
    },
    '0987654321': {
      nombre: 'Yudi Cardenas',
      cedula: '0987654321',
      edad: 19,
      email: 'ycardenas9@udi.edu.co',
      telefono: '+0987654321',
      direccion: 'Avenida 456, Ciudad',
      profesion: 'Ingeniera de Sistemas'
    }
  };

  constructor(private router: Router) {}

  login(username: string, password: string): Observable<any> {
    const user = this.users.find(u => u.username === username && u.password === password);
    
    return of(user ? { 
      success: true, 
      message: 'Login exitoso',
      cedula: user.cedula 
    } : { 
      success: false, 
      message: 'Credenciales incorrectas' 
    }).pipe(
      delay(1000),
      tap(response => {
        if (response.success) {
          const fakeToken = 'fake-jwt-token-' + Math.random().toString(36).substr(2);
          localStorage.setItem('token', fakeToken);
          localStorage.setItem('cedula', response.cedula || ''); // ← CORREGIDO
          localStorage.setItem('username', username);
          this.isAuthenticated.next(true);
        }
      })
    );
  }

  getPersonalInfo(): Observable<any> {
    const cedula = localStorage.getItem('cedula');
    const userInfo = this.personalInfo[cedula as keyof typeof this.personalInfo];
    
    return of(userInfo ? {
      success: true,
      data: userInfo
    } : {
      success: false,
      message: 'Información no encontrada'
    }).pipe(delay(800));
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('cedula');
    localStorage.removeItem('username');
    this.isAuthenticated.next(false);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): Observable<boolean> {
    return this.isAuthenticated.asObservable();
  }

  private hasToken(): boolean {
    return !!localStorage.getItem('token');
  }
}