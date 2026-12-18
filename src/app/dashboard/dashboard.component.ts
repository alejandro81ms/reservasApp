import { Component, inject } from '@angular/core';
import { AuthService } from '../core/services/auth.service';
import { UsuarioService } from '../usuarios/usuario.service';
import { HabitacionService } from '../habitaciones/habitacion.service';
import { HuespedService } from '../huespedes/huesped.service';
import { ReservaService } from '../reservas/reserva.service';
import { map } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  tarjetas = [
    { ruta: 'reservas', icono: 'calendar_month', titulo: 'Reservas vigentes',
      total: inject(ReservaService).listar().pipe(map(lista => lista.filter(r => [1, 2].includes(r.idEstado)).length)) },
    { ruta: 'habitaciones', icono: 'bed', titulo: 'Habitaciones disponibles',
      total: inject(HabitacionService).listar().pipe(map(lista => lista.filter(h => h.estadoHabitacion === 'Disponible').length)) },
    { ruta: 'huespedes', icono: 'people', titulo: 'Huéspedes registrados',
      total: inject(HuespedService).listar().pipe(map(lista => lista.length)) }
  ];

  constructor() {
    if (inject(AuthService).isAdmin()) {
      this.tarjetas.push({ ruta: 'usuarios', icono: 'manage_accounts', titulo: 'Usuarios registrados',
        total: inject(UsuarioService).listar().pipe(map(lista => lista.length)) });
    }
  }
}
