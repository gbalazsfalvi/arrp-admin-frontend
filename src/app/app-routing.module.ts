import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './auth/auth.guard';
import { LayoutComponent } from './layout/layout/layout.component';
import { ProfileComponent } from './layout/profile/profile.component';

const routes: Routes = [
  { path: 'login', loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule) },
  {
    path: '', component: LayoutComponent, children: [
      { path: 'profile', component: ProfileComponent },
      { path: 'home', loadChildren: () => import('./pages/home/home.module').then(m => m.HomeModule) },
      { path: 'admins', loadChildren: () => import('./pages/admin/admin.module').then(m => m.AdminModule) },
      { path: 'users', loadChildren: () => import('./pages/user/user.module').then(m => m.UserModule) },
      { path: 'banlist', loadChildren: () => import('./pages/banlist/banlist.module').then(m => m.BanlistModule) },
      { path: 'jobs', loadChildren: () => import('./pages/job/job.module').then(m => m.JobModule) },

      { path: '**', redirectTo: '/home' }
    ],
    canActivate: [AuthGuard]
  },
  { path: '**', redirectTo: '/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
