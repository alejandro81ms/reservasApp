import { Component, inject, OnInit } from '@angular/core';
import { HabitacionResponse } from '../../core/models/habitacion.model';
import { HabitacionService } from '../habitacion.service';
import { AuthService } from '../../core/services/auth.service';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HabitacionFormComponent } from '../habitacion-form/habitacion-form.component';
import { Observable } from 'rxjs';

@Component({
  standalone: false,
  templateUrl: './habitacion-list.component.html'
})
export class HabitacionListComponent implements OnInit {
  private servicio = inject(HabitacionService);
  cargando = false;
  fallo = false;
  private dialog = inject(MatDialog);
  private snack = inject(MatSnackBar);
  admin = inject(AuthService).isAdmin();
  filas: HabitacionResponse[] = [];
  estados = [{id: 1, nombre: 'Disponible'}, {id: 3, nombre: 'Limpieza'}, {id: 4, nombre: 'Mantenimiento'}];
  ngOnInit() { this.buscar(); }

  buscar() {
    this.cargando = true;
    this.fallo = false;
    this.servicio.listar().subscribe({
      next: datos => { this.filas = datos; this.cargando = false; },
      error: () => { this.fallo = true; this.cargando = false; }
    });
  }

  abrirFormulario(data?: HabitacionResponse) {
    this.dialog.open(HabitacionFormComponent, { width: '640px', data, disableClose: true })
      .afterClosed().subscribe(ok => { if (ok) this.actualizar(); });
  }

  private actualizar() {
    this.snack.open('Cambios guardados', 'Cerrar', { duration: 2500 });
    this.buscar();
  }

  private ejecutar(peticion: Observable<void>, texto: string) {
    if (this.cargando || !confirm(texto)) return;
    this.cargando = true;
    peticion.subscribe({ next: () => this.actualizar(), error: () => this.buscar() });
  }

  eliminar(item: HabitacionResponse) {
    this.ejecutar(this.servicio.eliminar(item.id), '¿Eliminar habitación #' + item.id + '?');
  }

  cambiarEstado(item: HabitacionResponse, estado: number, accion: string) {
    this.ejecutar(this.servicio.cambiarEstado(item.id, estado), '¿' + accion + ' en habitación ' + item.numero + '?');
  }
}
