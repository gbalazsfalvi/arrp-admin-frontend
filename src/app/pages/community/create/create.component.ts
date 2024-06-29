import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { BaseResponse } from 'src/app/shared/common/base';
import { BaseComponent } from 'src/app/shared/common/base-component';
import { CreateBanListRequest, CreateCommunityRequest } from 'src/app/shared/openapi';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { BanListService } from 'src/app/shared/service/banlist/banlist.service';
import { CommunityService } from 'src/app/shared/service/community/community.service';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { NotificationService } from 'src/app/shared/service/notification.service';

@Component({
  selector: 'app-create',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.scss']
})
export class CreateComponent extends BaseComponent implements OnInit {
  showCodeVersion = false;
  banListFormGroup = new FormGroup({
    license: new FormControl(null, [Validators.required]),
    reason: new FormControl(null, [Validators.required]),
    amount: new FormControl(null, [Validators.required, Validators.min(1), Validators.max(20000)]),

  });

  sources: string[] = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private service: CommunityService,
    private translate: TranslateService,
    private notify: NotificationService,
    private dialog: MatDialog,
    private loaderService: LoaderService,
    private profileSevice: AdminProfileService
  ) {
    super();
  }


  ngOnInit() {
    this.breadcrumbItemList = [
      { name: 'Közmunka', path: '/community', translate: true },
      { name: 'Közmunka létrehozása', path: '/community/create', translate: true },

    ];
  }

  public navigateToParent() {
    this.router.navigate(['../'], { relativeTo: this.route });
  }


  onSave() {
    const request: CreateCommunityRequest = {

      identifier: this.banListFormGroup.get('license').value,
      amount: this.banListFormGroup.get('amount').value,
      description: this.banListFormGroup.get('reason').value,

    }
    this.loaderService.load(true);
    const createSub = this.service.create(request).subscribe((response: BaseResponse) => {
      console.log(response);
      
      if (response.rc === 0) {
        this.notify.successMessage('Sikeres létrehozás');
        this.banListFormGroup.reset();
        this.navigateToParent();
        this.loaderService.load(false);
      } else if (response.rc === 605) {
        this.notify.errorMessageWithRc('NINCS ILYEN LICENSE-el RENDELKEZŐ JÁTÉKOS', response.rc);



      } else {
        console.log(response.rc);
        
        this.notify.errorMessageWithRc('HIBA', response.rc);
        this.loaderService.load(false);
      }
    }, () => {
      this.notify.errorMessageWithRc('HIBA', 1);
      this.loaderService.load(false);
    });
    this.subManager.add(createSub);
  }

}