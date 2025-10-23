import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
import type { LoginRequest } from '../interfaces/login/login-request.interface';
import type { LoginResponse } from '../interfaces/login/login-response.interface';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private readonly API_URL = environment.apiUrl;

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API_URL}/auth/login`, credentials, {
      withCredentials: true // Importante: permite enviar y recibir cookies
    });
  }

//   logout(): Observable<any> {
//     return this.http.post(`${this.API_URL}/logout`, {}, {
//       withCredentials: true
//     }).pipe(
//       tap(() => {
//         this.router.navigate(['/login']);
//       })
//     );
//   }

//   // Verificar si el usuario está autenticado
//   checkAuth(): Observable<any> {
//     return this.http.get(`${this.API_URL}/auth/verify`, {
//       withCredentials: true
//     });
//   }
}