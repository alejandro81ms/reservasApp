import { Component, inject, OnInit } from '@angular/core';
import { ReservaResponse } from '../../core/models/reserva.model';
import { ReservaService } from '../reserva.service';
import { AuthService } from '../../core/services/auth.service';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ReservaFormComponent } from '../reserva-form/reserva-form.component';
import { Observable } from 'rxjs';

@Component({
  standalone: false,
  templateUrl: './reserva-list.component.html'
})
export class ReservaListComponent implements OnInit {
  private servicio = inject(ReservaService);
  cargando = false;
  fallo = false;
  private dialog = inject(MatDialog);
  private snack = inject(MatSnackBar);
  admin = inject(AuthService).isAdmin();
  filas: ReservaResponse[] = [];

  ngOnInit() { this.buscar(); }

  buscar() {
    this.cargando = true;
    this.fallo = false;
    this.servicio.listar().subscribe({
      next: datos => { this.filas = datos; this.cargando = false; },
      error: () => { this.fallo = true; this.cargando = false; }
    });
  }

  abrirFormulario(data?: ReservaResponse) {
    this.dialog.open(ReservaFormComponent, { width: '640px', data, disableClose: true })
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

  eliminar(item: ReservaResponse) {
    this.ejecutar(this.servicio.eliminar(item.id), '¿Eliminar reserva #' + item.id + '?');
  }

  cambiarEstado(item: ReservaResponse, estado: number, accion: string) {
    this.ejecutar(this.servicio.cambiarEstado(item.id, estado), '¿' + accion + ' en reserva ' + item.id + '?');
  }
}
