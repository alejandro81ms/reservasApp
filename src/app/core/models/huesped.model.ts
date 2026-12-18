export interface HuespedRequest {
  nombre: string; apellido: string; email: string; telefono: string;
  idTipoDocumento: number; numeroDocumento: string; nacionalidad: string;
}

export interface HuespedResponse extends HuespedRequest {
  id: number;
  estadoRegistro: string;
  tipoDocumento: string;
}
