import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ReservaListComponent } from './reserva-list/reserva-list.component';

@NgModule({
  imports: [RouterModule.forChild([{ path: '', component: ReservaListComponent }])],
  exports: [RouterModule]
})
export class ReservasRoutingModule {}
