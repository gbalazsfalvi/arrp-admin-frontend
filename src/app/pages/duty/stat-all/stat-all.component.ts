import { DatePipe } from '@angular/common';
import { AfterViewInit, Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import * as moment from 'moment';
import { DutyStatDTO } from 'src/app/shared/openapi';
import { DutyService } from 'src/app/shared/service/duty/duty.service';
import { ChartDatas, ChartSeries } from '../statistics/statistics.component';
import { ViewExtendedStatComponent } from '../view-extended-stat/view-extended-stat.component';

@Component({
  selector: 'app-stat-all',
  templateUrl: './stat-all.component.html',
  styleUrls: ['./stat-all.component.scss']
})
export class StatAllComponent implements OnInit, OnChanges {
  @Input() statData: DutyStatDTO[] = [];
  adminForm: FormControl = new FormControl();
  adminList = [];
  fromDateForm: FormControl = new FormControl();
  toDateForm: FormControl = new FormControl();

  fromStatAllForm: FormControl = new FormControl();
  toStatAllForm: FormControl = new FormControl();
  multi: ChartSeries[] = [];
  view: any[] = [1500, 400];

  // options
  showXAxis: boolean = true;
  showYAxis: boolean = true;
  gradient: boolean = true;
  showLegend: boolean = true;
  showXAxisLabel: boolean = true;
  xAxisLabel: string = 'Dátum';
  showYAxisLabel: boolean = true;
  yAxisLabel: string = 'Perc';
  legendTitle: string = 'Adminok';

  colorScheme = {
    domain: ['#eb4034', '#0015cf', '#4d0d08', '#b700cf', '#1fad9f', '#00b309', '#8cb300', '#447874', '#147d04', '#944da1', '#69070f', '#301114', '#71ab95', '#b0ae3a', '#a86403']
  };

  constructor(private service: DutyService, public datepipe: DatePipe, private dialog: MatDialog,
  ) {
  }
  ngOnChanges(changes: SimpleChanges): void {
    this.statData.sort((a, b) => {
      return <any>new Date(b.date) - <any>new Date(a.date);
    });
    const tempIds = []

    this.statData.forEach(element => {
      if (!tempIds.includes(element.identifier)) {
        tempIds.push(element.identifier)
        this.adminList.push({ value: element.identifier, name: element.name });
        this.adminForm.setValue(this.adminList[0]);
      }
    });
    this.loadStatData();
  }

  ngOnInit(): void {
    const date = new Date();
    const todayEnd = new Date(date.setHours(23, 59, 59, 999)); // Sets to 23:59:59

    const fourDaysAgo = moment().subtract(4, 'days').startOf('day').toDate(); // Sets to 00:00
    const thirtyDaysAgo = moment().subtract(30, 'days').startOf('day').toDate(); // Sets to 00:00

    this.fromDateForm.setValue(fourDaysAgo);
    this.fromStatAllForm.setValue(thirtyDaysAgo);

    this.toDateForm.setValue(todayEnd);
    this.toStatAllForm.setValue(todayEnd);
  }

  select7() {
    const day2 = moment.utc(new Date()).subtract(7, 'days').toDate();
    this.fromStatAllForm.setValue(day2);
  }
  select30() {
    const day2 = moment.utc(new Date()).subtract(30, 'days').toDate();
    this.fromStatAllForm.setValue(day2);
  }
  onAdminChange() {
    this.loadStatData();

  }
  formatDataLabel(value) {
    if (value === 0) {
      return ''
    }
    return value + ' perc (' + (value / 60).toFixed(2) + ' óra)';
  }
  loadStatData() {
    this.multi = []
    let toDate = this.toDateForm.value as Date;
    const ogFromDate = this.fromDateForm.value as Date;
    let latest_date = this.datepipe.transform(toDate, 'yyyy-MM-dd');
    let allSimpleData: ChartDatas[] = [];

    this.statData.forEach(element => {
      let complexData: ChartSeries = {};
      allSimpleData = [];
      if (ogFromDate < moment.utc(toDate).subtract(1, 'day').toDate() && latest_date != this.datepipe.transform(element.date, 'yyyy-MM-dd')) {
        toDate = moment.utc(toDate).subtract(1, 'day').toDate();
      }
      latest_date = this.datepipe.transform(toDate, 'yyyy-MM-dd');
      if (this.datepipe.transform(element.date, 'yyyy-MM-dd') === latest_date) {
        allSimpleData.push({
          name: element.name,
          value: element.minutes
        })
      }

      complexData = {
        name: latest_date,
        series: allSimpleData
      }

      this.multi.push(complexData);

    });
  }

  viewStatistics() {
    // A fromDate és toDate timestamp formátumban történő beállítása
    const fromDate = new Date(this.fromStatAllForm.value).setHours(0, 0, 0, 0); // Kezdő dátum (00:00:00)
    const toDate = new Date(this.toStatAllForm.value).setHours(23, 59, 59, 999); // Befejező dátum (23:59:59)
    console.log(fromDate);
  
    // A statData szűrése a megadott idő intervallum alapján
    const result = this.statData.filter(a => {
      // A statisztikai adat dátuma timestamp formátumba konvertálása
      const date = new Date(a.date).getTime();
      
      // Szűrés a dátumok között, a dátumokat timestamp formátumban hasonlítjuk össze
      return date >= fromDate && date <= toDate;
    });
  
    console.log(this.statData);
  
    // Az eredményeket egy új listába gyűjtjük
    const finalList = [];
    result.forEach(element => {
      // A statisztikai adatokat az identifier alapján összesítjük
      finalList[element.identifier] = finalList[element.identifier]
        ? { name: element.name, count: finalList[element.identifier].count + element.minutes }
        : { name: element.name, count: element.minutes };
    });
  
    // Az összesített listát alakítjuk át a kívánt formátumba
    const returnList = [];
    for (let key in finalList) {
      returnList.push({ id: key, name: finalList[key].name, count: finalList[key].count });
    }
  
    // Megnyitjuk a dialógust a végső adatokkal
    const dialogRef = this.dialog.open(ViewExtendedStatComponent, {
      minWidth: '650px',
      minHeight: '800px',
      disableClose: true,
      data: returnList
    });
  }
  



}
