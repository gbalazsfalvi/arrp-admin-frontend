import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListComponent } from './list/list.component';
import { InventoryRoutingModule } from './inventory-routing.module';
import { CommonBaseModule } from 'src/app/common-base/common-base.module';
import { SharedModule } from 'src/app/shared/shared.module';



@NgModule({
  declarations: [
    ListComponent
  ],
  imports: [
    SharedModule,
    InventoryRoutingModule,
    CommonBaseModule,
  ]
})
export class InventoryModule { }
