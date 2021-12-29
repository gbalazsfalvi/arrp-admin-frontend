import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { AuthGuard } from 'src/app/auth/auth.guard';
import { AuthService } from '../service/auth/auth.service';
import { AutoLogoutService } from '../service/auth/auto-logout.service';
import { OtpService } from '../service/auth/otp/otp.service';




@NgModule({
  declarations: [],
  imports: [
    CommonModule
  ],
  providers: [
    AuthService, OtpService, AuthGuard,
    AutoLogoutService
  ]
})
export class DomainModule { }
