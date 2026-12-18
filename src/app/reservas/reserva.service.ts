import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { ReservaRequest, ReservaResponse } from '../core/models/reserva.model';

@Injectable({ providedIn: 'root' })
export class ReservaService {
  private http = inject(HttpClient);
  private url = environment.apiUrl + '/api/reservas';

  listar() { return this.http.get<ReservaResponse[]>(this.url); }
  obtener(id: number) { return this.http.get<ReservaResponse>(this.url + '/' + id); }
  registrar(datos: ReservaRequest) { return this.http.post<ReservaResponse>(this.url, datos); }
  actualizar(id: number, datos: ReservaRequest) {
    return this.http.put<ReservaResponse>(this.url + '/' + id, datos);
  }
  eliminar(id: number) { return this.http.delete<void>(this.url + '/' + id); }
  cambiarEstado(id: number, estado: number) {
    return this.http.patch<void>(this.url + '/' + id + '/estado/' + estado, null);
  }
}
