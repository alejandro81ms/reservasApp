import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { UsuarioRequest, UsuarioResponse } from '../core/models/usuario.model';
import { Observable } from 'rxjs';
import { UsuarioUpdateRequest } from '../core/models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private readonly baseUrl = `${environment.apiUrl}/api/usuarios`;

  constructor(private http: HttpClient) { }

  listar(): Observable<UsuarioResponse[]> {
    return this.http.get<UsuarioResponse[]>(this.baseUrl);
  }


  registrar(request: UsuarioRequest): Observable<UsuarioResponse> {
    return this.http.post<UsuarioResponse>(this.baseUrl, request);
  }

 
  actualizar(id: number, request: UsuarioUpdateRequest): Observable<UsuarioResponse> {
  return this.http.put<UsuarioResponse>(
    `${this.baseUrl}/${id}`,
    request
  );
}

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}