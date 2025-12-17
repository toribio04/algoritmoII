import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TiposCorteService } from '../../services/tipos-corte.service';
import { TipoDeCorte } from '../../models/tipo-de-corte.model';

/**
 * Componente para el CRUD de Tipos de Corte
 */
@Component({
  selector: 'app-tipos-corte',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="card">
      <h1>Gestión de Tipos de Corte</h1>
      
      <form [formGroup]="formulario" (ngSubmit)="guardar()">
        <div class="form-group">
          <label>Tipo de Corte:</label>
          <input type="text" formControlName="tipoDeCorte" />
          <div class="error-message" *ngIf="formulario.get('tipoDeCorte')?.invalid && formulario.get('tipoDeCorte')?.touched">
            El tipo de corte no puede estar vacío
          </div>
        </div>

        <div class="form-group">
          <label>Precio del Servicio:</label>
          <input type="number" step="0.01" formControlName="precioServicio" />
          <div class="error-message" *ngIf="formulario.get('precioServicio')?.invalid && formulario.get('precioServicio')?.touched">
            El precio debe ser mayor a 0
          </div>
        </div>

        <button type="submit" class="btn-primary" [disabled]="formulario.invalid">
          {{ modoEdicion ? 'Actualizar' : 'Agregar' }}
        </button>
        <button type="button" class="btn-secondary" *ngIf="modoEdicion" (click)="cancelarEdicion()">
          Cancelar
        </button>
      </form>
    </div>

    <div class="card">
      <h2>Listado de Tipos de Corte</h2>
      <div *ngIf="mensajeError" class="error-message">{{ mensajeError }}</div>
      
      <table *ngIf="tiposCorte.length > 0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Tipo de Corte</th>
            <th>Precio</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let tipo of tiposCorte">
            <td>{{ tipo.idTipoDeCorte }}</td>
            <td>{{ tipo.tipoDeCorte }}</td>
            <td>{{ tipo.precioServicio | number:'1.2-2' }}</td>
            <td>
              <button class="btn-success" (click)="editar(tipo)">Editar</button>
              <button class="btn-danger" (click)="eliminar(tipo.idTipoDeCorte)">Eliminar</button>
            </td>
          </tr>
        </tbody>
      </table>
      <p *ngIf="tiposCorte.length === 0">No hay tipos de corte registrados</p>
    </div>
  `
})
export class TiposCorteComponent implements OnInit {
  tiposCorte: TipoDeCorte[] = [];
  formulario: FormGroup;
  modoEdicion = false;
  idEditando: number | null = null;
  mensajeError: string = '';

  constructor(
    private service: TiposCorteService,
    private fb: FormBuilder
  ) {
    this.formulario = this.fb.group({
      tipoDeCorte: ['', [Validators.required, Validators.minLength(1)]],
      precioServicio: [0, [Validators.required, Validators.min(0.01)]]
    });
  }

  ngOnInit(): void {
    this.cargarTiposCorte();
  }

  /**
   * Carga todos los tipos de corte desde el backend
   */
  cargarTiposCorte(): void {
    this.service.obtenerTodos().subscribe({
      next: (data) => {
        this.tiposCorte = data;
        this.mensajeError = '';
      },
      error: (err) => {
        this.mensajeError = 'Error al cargar los tipos de corte: ' + (err.error?.error || err.message);
      }
    });
  }

  /**
   * Guarda un nuevo tipo de corte o actualiza uno existente
   */
  guardar(): void {
    if (this.formulario.invalid) {
      return;
    }

    const tipoDeCorte: TipoDeCorte = {
      idTipoDeCorte: this.idEditando || 0,
      tipoDeCorte: this.formulario.value.tipoDeCorte,
      precioServicio: this.formulario.value.precioServicio
    };

    if (this.modoEdicion && this.idEditando) {
      this.service.actualizar(this.idEditando, tipoDeCorte).subscribe({
        next: () => {
          this.cargarTiposCorte();
          this.cancelarEdicion();
          this.mensajeError = '';
        },
        error: (err) => {
          this.mensajeError = 'Error al actualizar: ' + (err.error?.error || err.message);
        }
      });
    } else {
      this.service.crear(tipoDeCorte).subscribe({
        next: () => {
          this.cargarTiposCorte();
          this.formulario.reset();
          this.mensajeError = '';
        },
        error: (err) => {
          this.mensajeError = 'Error al crear: ' + (err.error?.error || err.message);
        }
      });
    }
  }

  /**
   * Prepara el formulario para editar un tipo de corte
   */
  editar(tipo: TipoDeCorte): void {
    this.modoEdicion = true;
    this.idEditando = tipo.idTipoDeCorte;
    this.formulario.patchValue({
      tipoDeCorte: tipo.tipoDeCorte,
      precioServicio: tipo.precioServicio
    });
  }

  /**
   * Cancela la edición y resetea el formulario
   */
  cancelarEdicion(): void {
    this.modoEdicion = false;
    this.idEditando = null;
    this.formulario.reset();
  }

  /**
   * Elimina un tipo de corte
   */
  eliminar(id: number): void {
    if (confirm('¿Está seguro de eliminar este tipo de corte?')) {
      this.service.eliminar(id).subscribe({
        next: () => {
          this.cargarTiposCorte();
          this.mensajeError = '';
        },
        error: (err) => {
          this.mensajeError = 'Error al eliminar: ' + (err.error?.error || err.message);
        }
      });
    }
  }
}

