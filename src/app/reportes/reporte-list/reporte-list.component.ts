import { Component, inject, OnInit } from '@angular/core';
import { ReservaResponse } from '../../core/models/reserva.model';
import { ReporteService } from '../reporte.service';

@Component({
  standalone: false,
  templateUrl: './reporte-list.component.html'
})
export class ReporteListComponent implements OnInit {
  private servicio = inject(ReporteService);
  cargando = false;
  fallo = false;
  agrupado = false;
  grupos: { titulo: string; filas: ReservaResponse[] }[] = [];

  ngOnInit() { this.buscar(false); }

  buscar(agrupado: boolean) {
    this.agrupado = agrupado;
    this.cargando = true;
    this.fallo = false;
    this.grupos = [];
    this.servicio.listar(agrupado).subscribe({
      next: grupos => {
        this.grupos = grupos;
        this.cargando = false;
      },
      error: () => { this.fallo = true; this.cargando = false; }
    });
  }
}
