import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cliente, Localidad } from '../models/cliente.model';

/**
 * Servicio para comunicarse con el backend de Clientes
 */
@Injectable({
  providedIn: 'root'
})
export class ClientesService {
  private apiUrl = 'http://localhost:5000/api/Clientes';

  constructor(private http: HttpClient) { }

  /**
   * Obtiene todos los clientes
   */
  obtenerTodos(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.apiUrl);
  }

  /**
   * Obtiene un cliente por ID
   */
  obtenerPorId(id: number): Observable<Cliente> {
    return this.http.get<Cliente>(`${this.apiUrl}/${id}`);
  }

  /**
   * Obtiene todas las localidades
   */
  obtenerLocalidades(): Observable<Localidad[]> {
    return this.http.get<Localidad[]>(`${this.apiUrl}/localidades`);
  }

  /**
   * Crea un nuevo cliente
   */
  crear(cliente: Cliente): Observable<any> {
    return this.http.post(this.apiUrl, cliente);
  }

  /**
   * Actualiza un cliente existente
   */
  actualizar(id: number, cliente: Cliente): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, cliente);
  }

  /**
   * Elimina un cliente
   */
  eliminar(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}




