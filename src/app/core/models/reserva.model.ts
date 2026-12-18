import { HuespedResponse } from './huesped.model';
import { HabitacionResponse } from './habitacion.model';

export interface ReservaRequest {
  idHuesped: number; idHabitacion: number; fechaEntrada: string; fechaSalida: string; numeroPersonas: number;
}

export interface ReservaResponse extends Omit<ReservaRequest, 'idHuesped' | 'idHabitacion'> {
  id: number;
  estadoRegistro: string;
  huesped: HuespedResponse; habitacion: HabitacionResponse;
  idEstado: number; estado: string; precioNoche: number; precioTotal: number;
}
