import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListComponent } from './list/list.component';
import { CommonBaseModule } from 'src/app/common-base/common-base.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { UserRoutingModule } from './user-routing.module';
import { ModifyComponent } from './modify/modify.component';



@NgModule({
  declarations: [
    ListComponent,
    ModifyComponent
  ],
  imports: [
    SharedModule,
    UserRoutingModule,
    CommonBaseModule,
  ]
})
export class UserModule { }
