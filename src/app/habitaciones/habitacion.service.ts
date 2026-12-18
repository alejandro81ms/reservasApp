import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { HabitacionRequest, HabitacionResponse } from '../core/models/habitacion.model';

@Injectable({ providedIn: 'root' })
export class HabitacionService {
  private http = inject(HttpClient);
  private url = environment.apiUrl + '/api/habitaciones';

  listar() { return this.http.get<HabitacionResponse[]>(this.url); }
  obtener(id: number) { return this.http.get<HabitacionResponse>(this.url + '/' + id); }
  registrar(datos: HabitacionRequest) { return this.http.post<HabitacionResponse>(this.url, datos); }
  actualizar(id: number, datos: HabitacionRequest) {
    return this.http.put<HabitacionResponse>(this.url + '/' + id, datos);
  }
  eliminar(id: number) { return this.http.delete<void>(this.url + '/' + id); }
  cambiarEstado(id: number, estado: number) {
    return this.http.patch<void>(this.url + '/' + id + '/estado/' + estado, null);
  }
}
