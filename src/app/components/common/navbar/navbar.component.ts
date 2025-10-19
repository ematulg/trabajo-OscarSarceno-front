import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

export interface Menu {
  idMenu: number;
  name: string;
  route: string;
}

@Component({
  selector: 'app-navbar',
  imports: [ CommonModule, RouterLink, RouterLinkActive, MatButtonModule ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {

  private router = inject(Router);

  menuList: Menu[] = [ 
    { idMenu: 1, name: 'Inicio', route: '/home' },
    { idMenu: 2, name: 'Productos', route: '/products' },
    { idMenu: 3, name: 'Ventas', route: '/sales' },
    { idMenu: 4, name: 'Inventario', route: '/inventory' },
  ];

  onHome(): void {
    this.router.navigate(['/home']);
  }

}
