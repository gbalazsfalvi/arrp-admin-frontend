import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { BaseList } from 'src/app/shared/common/datasource-template/base-list';
import { PageInventorySearch, PageJobsSearch } from 'src/app/shared/openapi';
import { Admin } from 'src/app/shared/service/admin/admin.model';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { Inventory } from 'src/app/shared/service/inventory/inventory.model';
import { InventoryState } from 'src/app/shared/service/inventory/inventory.store';
import { Job } from 'src/app/shared/service/jobs/jobs.model';
import { JobService } from 'src/app/shared/service/jobs/jobs.service';
import { JobsState } from 'src/app/shared/service/jobs/jobs.store';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent extends BaseList<Inventory, InventoryState, PageInventorySearch> {

  valueForm:  FormControl = new FormControl();
  labelForm: FormControl = new FormControl();

  constructor(
    private service: JobService,
    private dialog: MatDialog,
    private router: Router,
    private route: ActivatedRoute,
    public profileService: AdminProfileService) {
    super(service, router);
  }

  initColumns(): string[] {
    return ['select', 'name', 'owner' ,'lastUpdated','actions'];
  }

  initColumnsOnDevice(): string[] {
    return this.initColumns();
  }
  formatNumber(num) {
    return num.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.')
  }
  initDataSource(): void {
    this.breadcrumbItemList = [
      { name: 'menu.admin-management.inventory', path: '/inventory', translate: true }
    ];
    this.sort.active = 'identifier';
    this.sort.direction = 'asc';
    this.paginator.pageIndex = 0;
    this.paginator.pageSize = 10;

    // this.onLangChange();
    this.loadDataSource();
  }

  searchParams(): PageJobsSearch {
   
    return {
      value: this.valueForm.value ? this.valueForm.value : null,
      label: this.labelForm.value ? this.labelForm.value : null,
    };
  }

  initFilter(): void {
    this.searchControlInit(this.valueForm);
    this.searchControlInit(this.labelForm);

  }
  filterValueChange($event) {
    this.loadDataSource();
  }

  
  disableInRowIfLoggedAdmin(admin: Admin) {

    return this.profileService.getAdminId() === admin.id;
  }
  onRowClicked(row) {
    if (!this.disableInRowIfLoggedAdmin(row)) {
      super.onRowClicked(row);
    }
  }
  onEdit(row: Job) {
    this.router.navigate([row.id, 'modify'], { relativeTo: this.route });
  }
  onDetails(row: Job) {
    this.savePage();
    this.router.navigate([row.id, 'details'], { relativeTo: this.route });
  }

}
