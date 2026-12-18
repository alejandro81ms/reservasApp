import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ReservaService } from '../reserva.service';
import { ReservaResponse } from '../../core/models/reserva.model';
import { aplicarErrores } from '../../core/utils/validaciones';
import { HuespedService } from '../../huespedes/huesped.service';
import { HabitacionService } from '../../habitaciones/habitacion.service';
import { HabitacionResponse } from '../../core/models/habitacion.model';
import { HuespedResponse } from '../../core/models/huesped.model';
import { forkJoin } from 'rxjs';

@Component({
  standalone: false,
  templateUrl: './reserva-form.component.html'
})
export class ReservaFormComponent {
  private servicio = inject(ReservaService);
  private dialog = inject(MatDialogRef<ReservaFormComponent>);
  data: ReservaResponse | null = inject(MAT_DIALOG_DATA);
  form: FormGroup;
  guardando = false;
  huespedes: HuespedResponse[] = [];
  habitaciones: HabitacionResponse[] = [];
  cargando = false;

  constructor() {
    const obligatorio = Validators.required;
    const entero = [obligatorio, Validators.min(1), Validators.pattern(/^[1-9]\d*$/)];
    this.form = inject(FormBuilder).group({
      idHuesped: [null, [obligatorio]],
      idHabitacion: [null, [obligatorio]],
      fechaEntrada: [null, [obligatorio]],
      fechaSalida: [null, [obligatorio]],
      numeroPersonas: [null, entero]
    }, { validators: group => {
      const { fechaEntrada, fechaSalida } = group.getRawValue();
      return fechaEntrada && fechaSalida && fechaEntrada >= fechaSalida ? { fechas: true } : null;
    } });
    const item = this.data;
    if (item) {
      this.form.patchValue(item);
      this.huespedes = [item.huesped];
      this.habitaciones = [item.habitacion];
      this.form.patchValue({ idHuesped: item.huesped.id, idHabitacion: item.habitacion.id });
      for (const key of ['idHuesped', 'idHabitacion', 'numeroPersonas']) this.form.get(key)?.disable();
      if (item.idEstado === 2) this.form.get('fechaEntrada')?.disable();
    } else {
      this.cargando = true;
      forkJoin({
        huespedes: inject(HuespedService).listar(),
        habitaciones: inject(HabitacionService).listar()
      }).subscribe({
        next: datos => {
          this.huespedes = datos.huespedes;
          this.habitaciones = datos.habitaciones.filter(h => h.estadoHabitacion === 'Disponible');
          this.cargando = false;
        },
        error: () => this.dialog.close()
      });
    }
  }

  guardar(): void {
    if (this.guardando) return;
    for (const control of Object.values(this.form.controls)) {
      if (typeof control.value === 'string') control.setValue(control.value.trim());
    }
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.guardando = true;
    const datos = this.form.getRawValue();
    const peticion = this.data ? this.servicio.actualizar(this.data.id, datos) : this.servicio.registrar(datos);
    peticion.subscribe({
      next: () => this.dialog.close(true),
      error: err => {
        this.guardando = false;
        aplicarErrores(this.form, err);
      }
    });
  }
}
