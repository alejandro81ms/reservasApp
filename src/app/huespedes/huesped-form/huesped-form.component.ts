import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { HuespedService } from '../huesped.service';
import { HuespedResponse } from '../../core/models/huesped.model';
import { aplicarErrores } from '../../core/utils/validaciones';

@Component({
  standalone: false,
  templateUrl: './huesped-form.component.html'
})
export class HuespedFormComponent {
  private servicio = inject(HuespedService);
  private dialog = inject(MatDialogRef<HuespedFormComponent>);
  data: HuespedResponse | null = inject(MAT_DIALOG_DATA);
  form: FormGroup;
  guardando = false;

  constructor() {
    const obligatorio = Validators.required;
    const texto = (min: number, max: number) => [obligatorio, Validators.pattern(/\S/),
      Validators.minLength(min), Validators.maxLength(max)];
    this.form = inject(FormBuilder).group({
      nombre: [null, texto(2, 50)],
      apellido: [null, texto(2, 50)],
      email: [null, [...texto(2, 100), Validators.email]],
      telefono: [null, [obligatorio, Validators.pattern(/^\d{10}$/)]],
      idTipoDocumento: [null, [obligatorio]],
      numeroDocumento: [null, texto(8, 20)],
      nacionalidad: [null, texto(2, 100)]
    });
    const item = this.data;
    if (item) {
      this.form.patchValue(item);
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
