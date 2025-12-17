import { Routes } from '@angular/router';
import { TiposCorteComponent } from './components/tipos-corte/tipos-corte.component';
import { ClientesComponent } from './components/clientes/clientes.component';
import { EstadisticasComponent } from './components/estadisticas/estadisticas.component';

export const routes: Routes = [
  { path: '', redirectTo: '/tipos-corte', pathMatch: 'full' },
  { path: 'tipos-corte', component: TiposCorteComponent },
  { path: 'clientes', component: ClientesComponent },
  { path: 'estadisticas', component: EstadisticasComponent }
];




