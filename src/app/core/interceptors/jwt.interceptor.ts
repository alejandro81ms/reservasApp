import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpInterceptor, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../services/auth.service';
import { environment } from '../../../environments/environment';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
  constructor(private auth: AuthService, private snack: MatSnackBar) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler) {
    if (!request.url.startsWith(environment.apiUrl + '/')) return next.handle(request);
    const login = request.url === environment.apiUrl + '/api/login';
    const token = this.auth.getToken();
    if (token && !login && this.auth.isAuthenticated()) {
      request = request.clone({ setHeaders: { Authorization: 'Bearer ' + token } });
    }
    return next.handle(request).pipe(catchError((err: HttpErrorResponse) => {
      if (err.status === 401 && !login) this.auth.logout();
      const mensajes: Record<number, string> = {
        0: 'No se pudo conectar. Intenta más tarde.',
        400: err.error?.errores?.[0] || err.error?.detail || 'Revisa los campos.',
        401: login ? 'Credenciales inválidas.' : 'Tu sesión expiró. Inicia sesión nuevamente.',
        403: 'No tienes permiso para realizar esta acción.',
        404: 'El recurso solicitado no existe.',
        409: err.error?.detail || 'La operación entra en conflicto con el estado actual.',
        503: 'Servicio no disponible. Intenta más tarde.'
      };
      this.snack.open(mensajes[err.status] || 'Ocurrió un error inesperado.', 'Cerrar', { duration: 5000 });
      return throwError(() => err);
    }));
  }
}
