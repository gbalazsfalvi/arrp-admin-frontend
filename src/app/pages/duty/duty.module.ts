import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListComponent } from './list/list.component';
import { DutyRoutingModule } from './duty-routing.module';
import { CommonBaseModule } from 'src/app/common-base/common-base.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { ListAllComponent } from './list-all/list-all.component';



@NgModule({
  declarations: [
    ListComponent,
    ListAllComponent
  ],
  imports: [
    SharedModule,
    DutyRoutingModule,
    CommonBaseModule,
  ]
})
export class DutyModule { }
