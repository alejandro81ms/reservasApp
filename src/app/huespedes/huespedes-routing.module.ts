import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { HuespedListComponent } from './huesped-list/huesped-list.component';

@NgModule({
  imports: [RouterModule.forChild([{ path: '', component: HuespedListComponent }])],
  exports: [RouterModule]
})
export class HuespedesRoutingModule {}
