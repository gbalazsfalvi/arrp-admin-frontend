import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatBaseComponent } from './stat-base/stat-base.component';
import { CommonBaseModule } from 'src/app/common-base/common-base.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { JobRoutingModule } from './stats-routing.module';
import { PieChartComponent } from './pie-chart/pie-chart.component';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { MoneyStatsComponent } from './money-stats/money-stats.component';
import { BankStatsComponent } from './bank-stats/bank-stats.component';



@NgModule({
  declarations: [
    StatBaseComponent,
    PieChartComponent,
    MoneyStatsComponent,
    BankStatsComponent
  ],
  imports: [
    SharedModule,
    JobRoutingModule,
    CommonBaseModule,
    NgxChartsModule
  ]
})
export class StatsModule { }
