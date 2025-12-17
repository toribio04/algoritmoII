import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="nav">
      <a routerLink="/tipos-corte" routerLinkActive="active">Tipos de Corte</a>
      <a routerLink="/clientes" routerLinkActive="active">Clientes</a>
      <a routerLink="/estadisticas" routerLinkActive="active">Estadísticas</a>
    </div>
    <div class="container">
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent {
  title = 'Sistema de Barbería';
}




