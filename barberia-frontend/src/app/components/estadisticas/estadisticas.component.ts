import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EstadisticasService } from '../../services/estadisticas.service';
import { EstadisticaCliente } from '../../models/estadistica.model';

/**
 * Componente para mostrar estadísticas de clientes atendidos por día
 */
@Component({
  selector: 'app-estadisticas',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card">
      <h1>Estadísticas de Clientes Atendidos</h1>
      
      <div *ngIf="mensajeError" class="error-message">{{ mensajeError }}</div>
      
      <table *ngIf="estadisticas.length > 0">
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Cantidad de Clientes Atendidos</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let estadistica of estadisticas">
            <td>{{ formatearFecha(estadistica.fecha) }}</td>
            <td>{{ estadistica.cantidadClientes }}</td>
          </tr>
        </tbody>
      </table>
      
      <div class="total-box" *ngIf="estadisticas.length > 0">
        <strong>Total General de Clientes Atendidos: {{ totalGeneral }}</strong>
      </div>
      
      <p *ngIf="estadisticas.length === 0 && !mensajeError">No hay datos disponibles</p>
    </div>
  `
})
export class EstadisticasComponent implements OnInit {
  estadisticas: EstadisticaCliente[] = [];
  mensajeError: string = '';

  constructor(private service: EstadisticasService) { }

  ngOnInit(): void {
    this.cargarEstadisticas();
  }

  /**
   * Carga las estadísticas desde el backend
   */
  cargarEstadisticas(): void {
    this.service.obtenerClientesPorDia().subscribe({
      next: (data) => {
        this.estadisticas = data;
        this.mensajeError = '';
      },
      error: (err) => {
        this.mensajeError = 'Error al cargar las estadísticas: ' + (err.error?.error || err.message);
      }
    });
  }

  /**
   * Calcula el total general de clientes atendidos
   */
  get totalGeneral(): number {
    return this.estadisticas.reduce((sum, est) => sum + est.cantidadClientes, 0);
  }

  /**
   * Formatea la fecha para mostrarla
   */
  formatearFecha(fecha: string | Date): string {
    const date = typeof fecha === 'string' ? new Date(fecha) : fecha;
    return date.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }
}

