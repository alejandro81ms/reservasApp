import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { HabitacionService } from '../habitacion.service';
import { HabitacionResponse } from '../../core/models/habitacion.model';
import { aplicarErrores } from '../../core/utils/validaciones';

@Component({
  standalone: false,
  templateUrl: './habitacion-form.component.html'
})
export class HabitacionFormComponent {
  private servicio = inject(HabitacionService);
  private dialog = inject(MatDialogRef<HabitacionFormComponent>);
  data: HabitacionResponse | null = inject(MAT_DIALOG_DATA);
  form: FormGroup;
  guardando = false;
  tipos = ['Sencilla', 'Doble', 'Suite'];

  constructor() {
    const obligatorio = Validators.required;
    const entero = [obligatorio, Validators.min(1), Validators.pattern(/^[1-9]\d*$/)];
    this.form = inject(FormBuilder).group({
      numero: [null, [obligatorio, Validators.pattern(/^[1-9]\d{0,9}$/)]],
      idTipo: [null, [obligatorio]],
      precio: [null, [obligatorio, Validators.min(0.01), Validators.pattern(/^\d{1,8}(\.\d{1,2})?$/)]],
      capacidad: [null, entero]
    });
    const item = this.data;
    if (item) {
      this.form.patchValue(item);
      this.form.patchValue({ idTipo: this.tipos.indexOf(item.tipo) + 1 });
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
