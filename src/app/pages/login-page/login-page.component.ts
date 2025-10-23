import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule, MatLabel } from '@angular/material/form-field';

import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login-page',
  imports: [MatFormFieldModule, MatInputModule, MatLabel, MatIconModule, MatButtonModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss'
})

export default class LoginPageComponent {

  private router = inject(Router);
  private authService = inject(AuthService);

  onLogin(): void {
    this.authService.login({ username: 'oesarcenor', password: 'password' }).subscribe({
      next: (response) => {
        console.log('Login successful:', response);
        // Redirigir al usuario a la página principal u otra página protegida
        this.router.navigate(['/home']);
      },
      error: (error) => {
       alert('Login failed:');
        // Manejar errores de login (mostrar mensaje al usuario, etc.)
      }
    });

    // this.router.navigate(['/home']);
  }



}
