import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { HabitacionListComponent } from './habitacion-list/habitacion-list.component';

@NgModule({
  imports: [RouterModule.forChild([{ path: '', component: HabitacionListComponent }])],
  exports: [RouterModule]
})
export class HabitacionesRoutingModule {}
