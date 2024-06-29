import { NgModule } from '@angular/core';
import { CommonBaseModule } from 'src/app/common-base/common-base.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { CommunityRoutingModule } from './community-routing.module';
import { ListComponent } from './list/list.component';
import { CreateComponent } from './create/create.component';



@NgModule({
  declarations: [
    ListComponent,
    CreateComponent,
  ],
  imports: [
    SharedModule,
    CommunityRoutingModule,
    CommonBaseModule,
  ]
})
export class CommunityModule { }
