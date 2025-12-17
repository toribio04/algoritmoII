import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TipoDeCorte } from '../models/tipo-de-corte.model';

/**
 * Servicio para comunicarse con el backend de TiposDeCorte
 */
@Injectable({
  providedIn: 'root'
})
export class TiposCorteService {
  private apiUrl = 'http://localhost:5000/api/TiposDeCorte';

  constructor(private http: HttpClient) { }

  /**
   * Obtiene todos los tipos de corte
   */
  obtenerTodos(): Observable<TipoDeCorte[]> {
    return this.http.get<TipoDeCorte[]>(this.apiUrl);
  }

  /**
   * Obtiene un tipo de corte por ID
   */
  obtenerPorId(id: number): Observable<TipoDeCorte> {
    return this.http.get<TipoDeCorte>(`${this.apiUrl}/${id}`);
  }

  /**
   * Crea un nuevo tipo de corte
   */
  crear(tipoDeCorte: TipoDeCorte): Observable<any> {
    return this.http.post(this.apiUrl, tipoDeCorte);
  }

  /**
   * Actualiza un tipo de corte existente
   */
  actualizar(id: number, tipoDeCorte: TipoDeCorte): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, tipoDeCorte);
  }

  /**
   * Elimina un tipo de corte
   */
  eliminar(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}




