import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { BaseList } from 'src/app/shared/common/datasource-template/base-list';
import { PageCommunitySearch } from 'src/app/shared/openapi';
import { Admin } from 'src/app/shared/service/admin/admin.model';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { NotificationService } from 'src/app/shared/service/notification.service';
import { Community } from 'src/app/shared/service/community/community.model';
import { CommunityState } from 'src/app/shared/service/community/community.store';
import { CommunityService } from 'src/app/shared/service/community/community.service';
import { ConfirmDeleteComponent } from 'src/app/common-base/confirm-delete/confirm-delete.component';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent extends BaseList<Community, CommunityState, PageCommunitySearch> {

  valueForm: FormControl = new FormControl();
  licenseForm: FormControl = new FormControl();
  reasonForm: FormControl = new FormControl();
  adminForm: FormControl = new FormControl();

  actual = true;
  only = true;
  actualForm: FormControl = new FormControl(true);
  onlyNewForm: FormControl = new FormControl(true);

  initSearch: PageCommunitySearch = null;
  detailedSearch = false;
  detailedSearchParams: PageCommunitySearch = null;

  constructor(
    private service: CommunityService,
    private dialog: MatDialog,
    private router: Router,
    private route: ActivatedRoute,
    private translate: TranslateService,
    private notify: NotificationService,
    private loaderService: LoaderService,
    public profileService: AdminProfileService) {
    super(service, router);
  }

  actualChanged() {
    this.actualForm.setValue(!this.actualForm.value);
    this.loadDataSource();

  }

  onlyNewChanged() {
    this.onlyNewForm.setValue(!this.onlyNewForm.value);
    this.loadDataSource();

  }


  initColumns(): string[] {
    return ['identifier', 'name', 'currentCommunityValue', 'totalCommunityValue', 'sepruk', 'lastMessage', 'lastAdmin', 'actions'];
  }

  initColumnsOnDevice(): string[] {
    return this.initColumns();
  }
  formatNumber(num) {
    return num.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.')
  }
  initDataSource(): void {
    this.breadcrumbItemList = [
      { name: 'Közmunka', path: '/community', translate: true }
    ];
    this.sort.active = 'identifier';
    this.sort.direction = 'asc';
    this.paginator.pageIndex = 0;
    this.paginator.pageSize = 10;

    // this.onLangChange();
    this.loadDataSource();

  }

  searchParams(): PageCommunitySearch {

    return {
      value: this.valueForm.value ? this.valueForm.value : null,
      onlyActive: this.actualForm.value ? this.actualForm.value : null,
      onlyNewData: this.onlyNewForm.value ? this.onlyNewForm.value : null,
      lastMessage: this.reasonForm.value ? this.reasonForm.value : null,
      lastAdmin: this.adminForm.value ? this.adminForm.value : null,

    };
  }

  initFilter(): void {
    this.searchControlInit(this.valueForm);
    this.searchControlInit(this.reasonForm);
    this.searchControlInit(this.actualForm);
    this.searchControlInit(this.adminForm);


  }
  filterValueChange($event) {
    this.detailedSearchParams = $event;
    this.loadDataSource();
  }

  onCreate() {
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

  deleteCommunity(row) {
    const unbanTitle = this.translate.instant('Közmunka törlése (LOGOLVA!)');
    const dialogRef = this.dialog.open(ConfirmDeleteComponent, {
      width: '500px',
      height: '200px',
      disableClose: true,
      data: unbanTitle
    });
    const dialogSub = dialogRef.afterClosed().subscribe(result => {
      if (result) {

        const deleteParSub = this.service.delete(row.id).subscribe((response) => {
          this.loaderService.load(false);

          if (response.rc === 0) {
            this.notify.successMessage('Sikeres törlés.');

          } else {
            this.notify.errorMessage('Sikertelen törlés.');

          }

          this.loadDataSource();
          this.clearSelection();
        }, () => this.loaderService.load(false));
        this.subManager.add(deleteParSub);
      }
    }, () => {
      this.loaderService.load(false);
      this.notify.errorMessage('Sikertelen törlés.');
    }, () => this.loaderService.load(false));
    this.subManager.add(dialogSub);
  }


}
