import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EstadisticaCliente } from '../models/estadistica.model';

/**
 * Servicio para comunicarse con el backend de Estadísticas
 */
@Injectable({
  providedIn: 'root'
})
export class EstadisticasService {
  private apiUrl = 'http://localhost:5000/api/Estadisticas';

  constructor(private http: HttpClient) { }

  /**
   * Obtiene la cantidad de clientes atendidos por día
   */
  obtenerClientesPorDia(): Observable<EstadisticaCliente[]> {
    return this.http.get<EstadisticaCliente[]>(`${this.apiUrl}/clientes-por-dia`);
  }
}




