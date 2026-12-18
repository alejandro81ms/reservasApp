import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthRequest, AuthResponse, JwtPayload } from '../models/auth.model';
import { Rol, ROLES } from '../models/usuario.model';
import { JwtHelper } from '../utils/jwt.helper';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly loginUrl = `${environment.apiUrl}/api/login`;
  private readonly tokenKey = 'auth_token';

  private vencimiento?: ReturnType<typeof setTimeout>;

  constructor(
    private dialog: MatDialog,
    private snack: MatSnackBar,
    private http: HttpClient,
    private router: Router
  ) {
    localStorage.removeItem(this.tokenKey);
    const token = this.getToken();
    if (token) this.programarSalida(token);
  }

  private programarSalida(token: string): void {
    clearTimeout(this.vencimiento);
    const exp = JwtHelper.decodeToken(token)?.exp ?? 0;
    this.vencimiento = setTimeout(() => {
      this.logout();
      this.snack.open('Tu sesión expiró. Inicia sesión nuevamente.', 'Cerrar', { duration: 4500 });
    }, Math.max(0, exp * 1000 - Date.now()));
  }

  login(credentials: AuthRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(this.loginUrl, credentials).pipe(
      tap((res) => {
        if (res?.token) {
          sessionStorage.setItem(this.tokenKey, res.token);
          this.programarSalida(res.token);
        }
      })
    );
  }

  logout(): void {
    clearTimeout(this.vencimiento);
    this.dialog.closeAll();
    sessionStorage.removeItem(this.tokenKey);
    this.router.navigate(['/auth/login']);
  }

  getToken(): string | null {
    return sessionStorage.getItem(this.tokenKey);
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    return !!token && !JwtHelper.isTokenExpired(token);
  }

  getPayload(): JwtPayload | null {
    const token = this.getToken();
    if (!token || JwtHelper.isTokenExpired(token)) {
      return null;
    }
    return JwtHelper.decodeToken(token);
  }

  getUsername(): string | null {
    return this.getPayload()?.sub ?? null;
  }

  getRoles(): Rol[] {
    return this.getPayload()?.roles ?? [];
  }

  hasRole(role: Rol): boolean {
    return this.getRoles().includes(role);
  }

  hasAnyRole(roles: Rol[]): boolean {
    return roles.some(role => this.hasRole(role));
  }

  isAdmin(): boolean {
    return this.hasRole(ROLES[0]);
  }
}