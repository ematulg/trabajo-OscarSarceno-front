import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule, MatHint, MatLabel } from '@angular/material/form-field';

import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-login-page',
  imports: [MatFormFieldModule, MatInputModule, MatLabel, MatIconModule, MatHint, MatButtonModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss'
})

export default class LoginPageComponent {

  onLogin(): void {
    
  }

}
