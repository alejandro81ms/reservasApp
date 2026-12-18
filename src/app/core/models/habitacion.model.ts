export interface HabitacionRequest {
  numero: string; idTipo: number; precio: number; capacidad: number;
}

export interface HabitacionResponse extends Omit<HabitacionRequest, 'idTipo'> {
  id: number;
  estadoRegistro: string;
  tipo: string; estadoHabitacion: string;
}
