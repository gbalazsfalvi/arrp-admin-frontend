import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { CommonBaseModule } from 'src/app/common-base/common-base.module';
import { ReportsRoutingModule } from './reports-routing.module';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { SharedModule } from 'src/app/shared/shared.module';
import { ListComponent } from './list/list.component';
import { StatisticsComponent } from './statistics/statistics.component';
import { StatAllComponent } from './stat-all/stat-all.component';
import { ViewExtendedStatComponent } from './view-extended-stat/view-extended-stat.component';



@NgModule({
  declarations: [
    ListComponent,
    StatisticsComponent,
    StatAllComponent,
    ViewExtendedStatComponent
  ],
  imports: [
    SharedModule,
    ReportsRoutingModule,
    CommonBaseModule,
    NgxChartsModule
  ],
  providers:[
    DatePipe
  ]
})
export class ReportsModule { }
