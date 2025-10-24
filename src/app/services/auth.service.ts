import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, catchError, map, Observable, of, tap } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
import type { LoginRequest } from '../interfaces/login/login-request.interface';
import type { LoginResponse } from '../interfaces/login/login-response.interface';

export interface User {
	username: string;
	name: string;
}

@Injectable({
	providedIn: 'root'
})
export class AuthService {

	// PRIVADO: Solo este servicio puede modificar el usuario
	private _user$ = new BehaviorSubject<User | null>(null);
	// PÚBLICO: Los componentes pueden observar cambios
	readonly user$ = this._user$.asObservable();

	private http = inject(HttpClient);
	private router = inject(Router);
	private readonly API_URL = environment.apiUrl;

	login(credentials: LoginRequest): Observable<LoginResponse> {
		return this.http.post<LoginResponse>(`${this.API_URL}/auth/login`, credentials, {
			withCredentials: true
		}).pipe(
			tap(response => {
				// Actualiza el usuario en el BehaviorSubject
				if (response.user) {
					this._user$.next(response.user);
				}
			})
		);
	}

	// Llama al backend; si el token httpOnly no está o es inválido, devolverá 401.
	checkAuth(): Observable<boolean> {
		return this.http.get<User>(`${this.API_URL}/auth/me`, { withCredentials: true }).pipe(
			tap(user => this._user$.next(user)), // Guarda el usuario
			map(() => true),
			catchError(() => {
				this._user$.next(null); // Limpia el usuario si no está autenticado
				return of(false);
			})
		);
	}

	logout(): Observable<void> {
		return this.http.post<void>(`${this.API_URL}/auth/logout`, {}, {
			withCredentials: true
		}).pipe(
			tap(() => {
				this._user$.next(null); // Limpia el usuario
				this.router.navigate(['/login']);
			})
		);
	}

	// Obtener el valor actual sin suscripción
	getCurrentUser(): User | null {
		return this._user$.getValue();
	}
}  