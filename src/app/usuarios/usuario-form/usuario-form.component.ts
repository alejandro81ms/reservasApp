import { aplicarErrores } from '../../core/utils/validaciones';
import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ROLES_CATALOGO, UsuarioRequest, UsuarioResponse } from '../../core/models/usuario.model';
import { UsuarioService } from '../usuario.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-usuario-form',
  standalone: false,
  templateUrl: './usuario-form.component.html',
  styleUrl: './usuario-form.component.scss'
})
export class UsuarioFormComponent implements OnInit {

  guardando = false;
  esEdicion = false;
  form: FormGroup;
  readonly rolesCatalogo = ROLES_CATALOGO;


  constructor(
    private fb: FormBuilder,
    private usuarioService: UsuarioService,
    private snackBar: MatSnackBar,
    private dialogRef: MatDialogRef<UsuarioFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: UsuarioResponse | null
  ) {
    this.form = this.fb.group({
      username: ['', [Validators.required, Validators.pattern(/^[a-zA-Z0-9._-]{5,20}$/), Validators.maxLength(20)]],
      password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(64), Validators.pattern(/^(?=.*[A-Za-z])(?=.*[0-9]).+$/)]],
      roles: [null, [Validators.required]]
    });
  }
  ngOnInit(): void {
    if (this.data) {
      this.esEdicion = true;
      this.form.patchValue({
        username: this.data.username,
        roles: this.data.roles[0]
      });

      this.form.get('username')?.disable();
      this.form.get('password')?.removeValidators(Validators.required);
      this.form.get('password')?.updateValueAndValidity();
    }
  }

  guardar(): void {
  if (!this.esEdicion) this.form.get('username')?.setValue(this.form.value.username.trim());
  if (this.form.invalid || this.guardando) {
    this.form.markAllAsTouched();
    return;
  }

  this.guardando = true;

  const request: UsuarioRequest = { ...this.form.getRawValue(), roles: [this.form.value.roles] };

  const obs = this.esEdicion
    ? this.usuarioService.actualizar(this.data!.id, {
        roles: request.roles, password: request.password || undefined
      })
    : this.usuarioService.registrar(request);

  obs.subscribe({
    next: () => {
      this.guardando = false;
      this.dialogRef.close(true);
      this.mostrarMensaje(
        `Usuario: ${request.username} ${this.esEdicion ? 'actualizado' : 'registrado'}`
      );
    },
    error: err => {
        this.guardando = false;
        aplicarErrores(this.form, err);
      }
    });
}

  cancelar(): void {
    this.dialogRef.close(false);
  }

  private mostrarMensaje(mensaje: string): void {
    this.snackBar.open(mensaje, 'Cerrar', { duration: 3000 });
  }

}
