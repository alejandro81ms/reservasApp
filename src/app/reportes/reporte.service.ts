import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { environment } from '../../environments/environment';
import { ReservaResponse } from '../core/models/reserva.model';

@Injectable({ providedIn: 'root' })
export class ReporteService {
  private http = inject(HttpClient);
  private url = environment.apiUrl + '/api/reservas/reportes/';

  listar(agrupado: boolean) {
    if (agrupado) {
      return this.http.get<Record<string, ReservaResponse[]>>(this.url + 'por-estado').pipe(
        map(datos => Object.entries(datos).map(([titulo, filas]) => ({ titulo, filas })))
      );
    }
    return this.http.get<ReservaResponse[]>(this.url + 'historico').pipe(
      map(filas => filas.length ? [{ titulo: 'Histórico', filas }] : [])
    );
  }
}
