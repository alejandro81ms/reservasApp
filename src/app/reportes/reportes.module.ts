import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from '../material/material.module';
import { ReportesRoutingModule } from './reportes-routing.module';
import { ReporteListComponent } from './reporte-list/reporte-list.component';


@NgModule({
  declarations: [ReporteListComponent],
  imports: [CommonModule, ReactiveFormsModule, MaterialModule, ReportesRoutingModule]
})
export class ReportesModule {}
