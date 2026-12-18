import { HttpErrorResponse } from '@angular/common/http';
import { FormGroup } from '@angular/forms';

export function aplicarErrores(form: FormGroup, error: HttpErrorResponse): void {
  if (error.status !== 400 || !Array.isArray(error.error?.errores)) return;
  for (const mensaje of error.error.errores) {
    const partes = /^(\w+):\s*(.+)$/.exec(mensaje);
    if (!partes) continue;
    const control = form.get(partes[1]);
    if (control?.enabled) {
      control.setErrors({ ...control.errors, servidor: partes[2] });
      control.markAsTouched();
    }
  }
}
