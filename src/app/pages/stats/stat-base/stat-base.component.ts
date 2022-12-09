import { Component, OnInit } from '@angular/core';
import { GetMoneyStatsRequest, TotalStatRequest, TotalStatResponse } from 'src/app/shared/openapi';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { UserService } from 'src/app/shared/service/user/user.service';

@Component({
  selector: 'app-stat-base',
  templateUrl: './stat-base.component.html',
  styleUrls: ['./stat-base.component.scss']
})
export class StatBaseComponent implements OnInit {
  breadcrumbItemList: { name: string; path: string; translate: boolean; }[];
  moneyStats = {};
  bankStats = {};
  totalResponse: TotalStatResponse;
  constructor(
    private userService: UserService,
    private loader: LoaderService
  ) { }

  ngOnInit(): void {
    this.breadcrumbItemList = [
      { name: 'Statisztikák', path: '/statistics', translate: true },
    ];
    const request: TotalStatRequest = {};
    this.userService.getTotalStats(request).subscribe((resp) => {
      this.totalResponse = resp;
      const request2: GetMoneyStatsRequest = { count: 7 };
      this.userService.getMoneyStats(request2).subscribe((resp2) => {
        this.moneyStats = resp2.moneyList.reverse();
        this.bankStats = resp2.bankList.reverse();

      });
    });

  }
  numberWithCommas(x) {
    x = x?.toString();
    var pattern = /(-?\d+)(\d{3})/;
    while (pattern.test(x))
      x = x.replace(pattern, "$1,$2");
    return x;
  }
  refreshServer() {
    const request: TotalStatRequest = {};
    this.loader.load(true);
    this.userService.getTotalStats(request).subscribe((resp) => {
      this.totalResponse = resp;
      console.log(this.totalResponse);
      this.loader.load(false);
    });
  }


}
