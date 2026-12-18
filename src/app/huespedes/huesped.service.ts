import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { HuespedRequest, HuespedResponse } from '../core/models/huesped.model';

@Injectable({ providedIn: 'root' })
export class HuespedService {
  private http = inject(HttpClient);
  private url = environment.apiUrl + '/api/huespedes';

  listar() { return this.http.get<HuespedResponse[]>(this.url); }
  obtener(id: number) { return this.http.get<HuespedResponse>(this.url + '/' + id); }
  registrar(datos: HuespedRequest) { return this.http.post<HuespedResponse>(this.url, datos); }
  actualizar(id: number, datos: HuespedRequest) {
    return this.http.put<HuespedResponse>(this.url + '/' + id, datos);
  }
  eliminar(id: number) { return this.http.delete<void>(this.url + '/' + id); }
}
