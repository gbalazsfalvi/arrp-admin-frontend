import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ConfirmDeleteComponent } from 'src/app/common-base/confirm-delete/confirm-delete.component';
import { BaseList } from 'src/app/shared/common/datasource-template/base-list';
import { PageAdminSearch } from 'src/app/shared/openapi';
import { PageUserSearch } from 'src/app/shared/openapi/model/pageUserSearch';
import { Admin } from 'src/app/shared/service/admin/admin.model';
import { AdminService } from 'src/app/shared/service/admin/admin.service';
import { AdminState } from 'src/app/shared/service/admin/admin.store';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { NotificationService } from 'src/app/shared/service/notification.service';
import { User } from 'src/app/shared/service/user/user.model';
import { UserService } from 'src/app/shared/service/user/user.service';
import { UserState } from 'src/app/shared/service/user/user.store';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent extends BaseList<User, UserState, PageUserSearch> {

  identifierForm: FormControl = new FormControl();
  firstNameForm: FormControl = new FormControl();
  lastNameForm: FormControl = new FormControl();

  initSearch: PageAdminSearch = null;
  detailedSearch = false;
  detailedSearchParams: PageUserSearch = null;

  constructor(
    private service: UserService,
    private dialog: MatDialog,
    private router: Router,
    private route: ActivatedRoute,
    private translate: TranslateService,
    private notify: NotificationService,
    private loaderService: LoaderService,
    public profileService: AdminProfileService) {
    super(service, router);
  }

  initColumns(): string[] {
    return ['select', 'identifier', 'firstName', 'lastName','permissionLevel','job','dateOfBirth','sex','money','bank','actions'];
  }

  initColumnsOnDevice(): string[] {
    return this.initColumns();
  }
  formatNumber(num) {
    return num.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.')
  }
  initDataSource(): void {
    this.breadcrumbItemList = [
      { name: 'menu.admin-management.user', path: '/users', translate: true }
    ];
    this.sort.active = 'identifier';
    this.sort.direction = 'asc';
    this.paginator.pageIndex = 0;
    this.paginator.pageSize = 20;

    // this.onLangChange();
    this.loadDataSource();
  }

  onEdit(row: User){
    this.router.navigate([row.id, 'modify'], { relativeTo: this.route });
  }
  searchParams(): PageUserSearch {
   
    return {
      ids: this.identifierForm.value ?  [this.identifierForm.value] : null,
      // admin: true,
      firstName: this.firstNameForm.value ? this.firstNameForm.value : null,
      lastName: this.lastNameForm.value ? this.lastNameForm.value : null,
    };
  }

  initFilter(): void {
    this.searchControlInit(this.identifierForm);
    this.searchControlInit(this.lastNameForm);
    this.searchControlInit(this.firstNameForm);

  }
  filterValueChange($event) {
    this.detailedSearchParams = $event;
    this.loadDataSource();
  }

  onCreate() {
    this.savePage();
    this.router.navigate([`create`], { relativeTo: this.route });
  }

  disableInRowIfLoggedAdmin(admin: Admin) {

    return this.profileService.getAdminId() === admin.id;
  }
  onRowClicked(row) {
    if (!this.disableInRowIfLoggedAdmin(row)) {
      super.onRowClicked(row);
    }
  }


}
