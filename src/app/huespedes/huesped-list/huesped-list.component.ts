import { Component, inject, OnInit } from '@angular/core';
import { HuespedResponse } from '../../core/models/huesped.model';
import { HuespedService } from '../huesped.service';
import { AuthService } from '../../core/services/auth.service';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HuespedFormComponent } from '../huesped-form/huesped-form.component';
import { Observable } from 'rxjs';

@Component({
  standalone: false,
  templateUrl: './huesped-list.component.html'
})
export class HuespedListComponent implements OnInit {
  private servicio = inject(HuespedService);
  cargando = false;
  fallo = false;
  private dialog = inject(MatDialog);
  private snack = inject(MatSnackBar);
  admin = inject(AuthService).isAdmin();
  filas: HuespedResponse[] = [];

  ngOnInit() { this.buscar(); }

  buscar() {
    this.cargando = true;
    this.fallo = false;
    this.servicio.listar().subscribe({
      next: datos => { this.filas = datos; this.cargando = false; },
      error: () => { this.fallo = true; this.cargando = false; }
    });
  }

  abrirFormulario(data?: HuespedResponse) {
    this.dialog.open(HuespedFormComponent, { width: '640px', data, disableClose: true })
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

  eliminar(item: HuespedResponse) {
    this.ejecutar(this.servicio.eliminar(item.id), '¿Eliminar huésped #' + item.id + '?');
  }

}
