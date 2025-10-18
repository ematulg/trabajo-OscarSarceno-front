import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

export interface Menu {
  idMenu: number;
  name: string;
  route: string;
}

@Component({
  selector: 'app-navbar',
  imports: [ MatButtonModule ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {

  menuList: Menu[] = [ 
    { idMenu: 1, name: 'Inicio', route: '/home' },
    { idMenu: 2, name: 'Productos', route: '/home' },
    { idMenu: 2, name: 'Inventario', route: '/inventory' },
  ];

}
