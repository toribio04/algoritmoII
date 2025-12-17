import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClientesService } from '../../services/clientes.service';
import { Cliente, Localidad } from '../../models/cliente.model';

/**
 * Componente para el CRUD de Clientes
 */
@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="card">
      <h1>Gestión de Clientes</h1>
      
      <form [formGroup]="formulario" (ngSubmit)="guardar()">
        <div class="form-group">
          <label>Tipo de Documento:</label>
          <select formControlName="tipoDoc">
            <option value="">Seleccione...</option>
            <option value="DNI">DNI</option>
            <option value="CUIT">CUIT</option>
            <option value="CUIL">CUIL</option>
            <option value="PASAPORTE">PASAPORTE</option>
            <option value="CI">CI</option>
            <option value="LE">LE</option>
            <option value="LC">LC</option>
          </select>
          <div class="error-message" *ngIf="formulario.get('tipoDoc')?.invalid && formulario.get('tipoDoc')?.touched">
            Debe seleccionar un tipo de documento
          </div>
        </div>

        <div class="form-group">
          <label>Documento:</label>
          <input type="text" formControlName="documento" />
          <div class="error-message" *ngIf="formulario.get('documento')?.invalid && formulario.get('documento')?.touched">
            {{ getMensajeErrorDocumento() }}
          </div>
        </div>

        <div class="form-group">
          <label>Apellido:</label>
          <input type="text" formControlName="apellido" />
          <div class="error-message" *ngIf="formulario.get('apellido')?.invalid && formulario.get('apellido')?.touched">
            El apellido es requerido
          </div>
        </div>

        <div class="form-group">
          <label>Nombres:</label>
          <input type="text" formControlName="nombres" />
          <div class="error-message" *ngIf="formulario.get('nombres')?.invalid && formulario.get('nombres')?.touched">
            Los nombres son requeridos
          </div>
        </div>

        <div class="form-group">
          <label>Domicilio:</label>
          <input type="text" formControlName="domicilio" />
        </div>

        <div class="form-group">
          <label>Localidad:</label>
          <select formControlName="idLocalidad">
            <option value="">Seleccione...</option>
            <option *ngFor="let loc of localidades" [value]="loc.idLocalidad">
              {{ loc.localidad }}
            </option>
          </select>
          <div class="error-message" *ngIf="formulario.get('idLocalidad')?.invalid && formulario.get('idLocalidad')?.touched">
            Debe seleccionar una localidad
          </div>
        </div>

        <div class="form-group">
          <label>Teléfono Fijo:</label>
          <input type="text" formControlName="telefonoFijo" />
        </div>

        <div class="form-group">
          <label>Teléfono Celular:</label>
          <input type="text" formControlName="telefonoCelular" />
        </div>

        <div class="form-group">
          <label>Facebook:</label>
          <input type="text" formControlName="facebook" />
        </div>

        <div class="form-group">
          <label>Twitter:</label>
          <input type="text" formControlName="twitter" />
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
      <h2>Listado de Clientes</h2>
      <div *ngIf="mensajeError" class="error-message">{{ mensajeError }}</div>
      
      <table *ngIf="clientes.length > 0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Tipo Doc</th>
            <th>Documento</th>
            <th>Apellido</th>
            <th>Nombres</th>
            <th>Localidad</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let cliente of clientes">
            <td>{{ cliente.idCliente }}</td>
            <td>{{ cliente.tipoDoc }}</td>
            <td>{{ cliente.documento }}</td>
            <td>{{ cliente.apellido }}</td>
            <td>{{ cliente.nombres }}</td>
            <td>{{ getNombreLocalidad(cliente.idLocalidad) }}</td>
            <td>
              <button class="btn-success" (click)="editar(cliente)">Editar</button>
              <button class="btn-danger" (click)="eliminar(cliente.idCliente)">Eliminar</button>
            </td>
          </tr>
        </tbody>
      </table>
      <p *ngIf="clientes.length === 0">No hay clientes registrados</p>
    </div>
  `
})
export class ClientesComponent implements OnInit {
  clientes: Cliente[] = [];
  localidades: Localidad[] = [];
  formulario: FormGroup;
  modoEdicion = false;
  idEditando: number | null = null;
  mensajeError: string = '';

  constructor(
    private service: ClientesService,
    private fb: FormBuilder
  ) {
    this.formulario = this.fb.group({
      tipoDoc: ['', Validators.required],
      documento: ['', [Validators.required, this.validarDocumento.bind(this)]],
      apellido: ['', Validators.required],
      nombres: ['', Validators.required],
      domicilio: [''],
      idLocalidad: ['', Validators.required],
      telefonoFijo: [''],
      telefonoCelular: [''],
      facebook: [''],
      twitter: ['']
    });

    // Validar documento cuando cambia el tipo de documento
    this.formulario.get('tipoDoc')?.valueChanges.subscribe(() => {
      this.formulario.get('documento')?.updateValueAndValidity();
    });
  }

  ngOnInit(): void {
    this.cargarClientes();
    this.cargarLocalidades();
  }

  /**
   * Carga todos los clientes desde el backend
   */
  cargarClientes(): void {
    this.service.obtenerTodos().subscribe({
      next: (data) => {
        this.clientes = data;
        this.mensajeError = '';
      },
      error: (err) => {
        this.mensajeError = 'Error al cargar los clientes: ' + (err.error?.error || err.message);
      }
    });
  }

  /**
   * Carga todas las localidades desde el backend
   */
  cargarLocalidades(): void {
    this.service.obtenerLocalidades().subscribe({
      next: (data) => {
        this.localidades = data;
      },
      error: (err) => {
        this.mensajeError = 'Error al cargar las localidades: ' + (err.error?.error || err.message);
      }
    });
  }

  /**
   * Valida el documento según el tipo de documento
   */
  validarDocumento(control: any): { [key: string]: any } | null {
    const tipoDoc = this.formulario?.get('tipoDoc')?.value;
    const documento = control.value?.replace(/[-.]/g, '').trim() || '';

    if (!tipoDoc || !documento) {
      return null;
    }

    const tipoDocUpper = tipoDoc.toUpperCase();

    if (tipoDocUpper === 'CUIT' || tipoDocUpper === 'CUIL') {
      if (documento.length !== 11 || !/^\d+$/.test(documento)) {
        return { documentoInvalido: true };
      }
    } else {
      if ((documento.length !== 7 && documento.length !== 8) || !/^\d+$/.test(documento)) {
        return { documentoInvalido: true };
      }
    }

    return null;
  }

  /**
   * Obtiene el mensaje de error para el campo documento
   */
  getMensajeErrorDocumento(): string {
    const tipoDoc = this.formulario.get('tipoDoc')?.value;
    if (!tipoDoc) {
      return 'Debe seleccionar primero el tipo de documento';
    }
    const tipoDocUpper = tipoDoc.toUpperCase();
    if (tipoDocUpper === 'CUIT' || tipoDocUpper === 'CUIL') {
      return 'Para CUIT o CUIL, el documento debe tener exactamente 11 dígitos';
    }
    return 'El documento debe tener 7 u 8 dígitos';
  }

  /**
   * Obtiene el nombre de la localidad por su ID
   */
  getNombreLocalidad(idLocalidad: number): string {
    const localidad = this.localidades.find(l => l.idLocalidad === idLocalidad);
    return localidad ? localidad.localidad : 'N/A';
  }

  /**
   * Guarda un nuevo cliente o actualiza uno existente
   */
  guardar(): void {
    if (this.formulario.invalid) {
      return;
    }

    const cliente: Cliente = {
      idCliente: this.idEditando || 0,
      tipoDoc: this.formulario.value.tipoDoc,
      documento: this.formulario.value.documento,
      apellido: this.formulario.value.apellido,
      nombres: this.formulario.value.nombres,
      domicilio: this.formulario.value.domicilio || undefined,
      idLocalidad: this.formulario.value.idLocalidad,
      telefonoFijo: this.formulario.value.telefonoFijo || undefined,
      telefonoCelular: this.formulario.value.telefonoCelular || undefined,
      facebook: this.formulario.value.facebook || undefined,
      twitter: this.formulario.value.twitter || undefined
    };

    if (this.modoEdicion && this.idEditando) {
      this.service.actualizar(this.idEditando, cliente).subscribe({
        next: () => {
          this.cargarClientes();
          this.cancelarEdicion();
          this.mensajeError = '';
        },
        error: (err) => {
          this.mensajeError = 'Error al actualizar: ' + (err.error?.error || err.message);
        }
      });
    } else {
      this.service.crear(cliente).subscribe({
        next: () => {
          this.cargarClientes();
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
   * Prepara el formulario para editar un cliente
   */
  editar(cliente: Cliente): void {
    this.modoEdicion = true;
    this.idEditando = cliente.idCliente;
    this.formulario.patchValue({
      tipoDoc: cliente.tipoDoc,
      documento: cliente.documento,
      apellido: cliente.apellido,
      nombres: cliente.nombres,
      domicilio: cliente.domicilio || '',
      idLocalidad: cliente.idLocalidad,
      telefonoFijo: cliente.telefonoFijo || '',
      telefonoCelular: cliente.telefonoCelular || '',
      facebook: cliente.facebook || '',
      twitter: cliente.twitter || ''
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
   * Elimina un cliente
   */
  eliminar(id: number): void {
    if (confirm('¿Está seguro de eliminar este cliente?')) {
      this.service.eliminar(id).subscribe({
        next: () => {
          this.cargarClientes();
          this.mensajeError = '';
        },
        error: (err) => {
          this.mensajeError = 'Error al eliminar: ' + (err.error?.error || err.message);
        }
      });
    }
  }
}




