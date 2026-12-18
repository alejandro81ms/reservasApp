import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ReporteListComponent } from './reporte-list/reporte-list.component';

@NgModule({
  imports: [RouterModule.forChild([{ path: '', component: ReporteListComponent }])],
  exports: [RouterModule]
})
export class ReportesRoutingModule {}
