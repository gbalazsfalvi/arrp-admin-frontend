import { Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { FormControl } from '@angular/forms';
import { DutyStatDTO } from 'src/app/shared/openapi';
import { DutyService } from 'src/app/shared/service/duty/duty.service';
import { DatePipe } from '@angular/common'
import * as moment from 'moment';
import { from } from 'rxjs';
import { LoaderService } from 'src/app/shared/service/loader.service';

@Component({
  selector: 'app-statistics',
  templateUrl: './statistics.component.html',
  styleUrls: ['./statistics.component.scss']
})
export class StatisticsComponent implements OnInit, OnChanges {
  adminForm: FormControl = new FormControl();
  fromDateForm: FormControl = new FormControl();
  toDateForm: FormControl = new FormControl();

  name = 'Angular';
  // view: any[];
  width: number = 700;
  height: number = 300;
  fitContainer: boolean = false;

  view: any[] = [1500, 350];
  // options for the chart
  showXAxis = true;
  showYAxis = true;
  gradient = true;
  showLegend = true;
  showXAxisLabel = true;
  xAxisLabel = 'Dátum';
  showYAxisLabel = true;
  yAxisLabel = 'Perc';
  timeline = false;
  doughnut = true;
  barPadding = 0.02;

  colorScheme = {
    domain: ['#9370DB', '#87CEFA', '#FA8072', '#F00F50', '#90EE90', '#0070DB', '#000000']
  };
  //pie
  showLabels = true;
  simpleChart: ChartDatas[] = [];
  constructor(private service: DutyService, public datepipe: DatePipe, private loader: LoaderService) { }
  ngOnChanges(changes: SimpleChanges): void {
  }
  statData: DutyStatDTO[] = [];
  adminList = [];
  sumAll = 0;
  sumMax = 0;
  sumAvg = 0;


  ngOnInit(): void {
    let toDate = new Date();
    toDate.setHours(23, 59, 59, 999);

    let latest_date = this.datepipe.transform(toDate, 'yyyy-MM-dd');

    let fromDate = moment.utc(toDate).subtract(7, 'days').toDate();
    fromDate.setHours(0, 0, 0, 0);

    let lastWeek = this.datepipe.transform(fromDate, 'yyyy-MM-dd');

    this.fromDateForm.setValue(fromDate);
    this.toDateForm.setValue(toDate);

    this.loader.load(true);
    this.service.getallDuty({ secCode: 1234 }).subscribe(a => {
      this.statData = a.data;
      this.loader.load(false);
      this.statData.sort((a, b) => {
        return <any>new Date(b.date) - <any>new Date(a.date);
      });

      const tempIds = [];
      this.statData.forEach(element => {
        if (!tempIds.includes(element.identifier)) {
          tempIds.push(element.identifier);
          this.adminList.push({ value: element.identifier, name: element.name });
          this.adminForm.setValue(this.adminList[0]);
        }
      });

      this.loadStatData();
    });

    this.fromDateForm.valueChanges.subscribe(() => {
      this.loadStatData();
    });
    this.toDateForm.valueChanges.subscribe(() => {
      this.loadStatData();
    });
  }


  formatDataLabel(value) {
    if (value === 0) {
      return ''
    }
    return value + ' perc (' + (value / 60).toFixed(2) + ' óra)';
  }
  loadStatData() {
    this.simpleChart = [];
    this.sumMax = 0;
    this.sumAll = 0;
    this.sumAvg = 0;
    const sumAvgList = [];
  
    // Az eredeti keresési intervallumok timestamp formában
    const ogFromDate = new Date(this.fromDateForm.value).setHours(0, 0, 0, 0); // Kezdődátum: 00:00:00
    const toDate = new Date(this.toDateForm.value).setHours(23, 59, 59, 999);  // Végdátum: 23:59:59
  
    this.statData.forEach(element => {
      // Elem dátumának timestampre konvertálása
      const elementTimestamp = new Date(element.date).getTime();
  
      // Csak a megadott intervallumba eső és a megfelelő azonosítójú adatok feldolgozása
      if (
        element.identifier === this.adminForm.value.value &&
        elementTimestamp >= ogFromDate && 
        elementTimestamp <= toDate
      ) {
        // Összesített idő növelése
        console.log(element.date);
        console.log(element.minutes);
        
        
        this.sumAll += element.minutes;
  
        // Maximum érték frissítése
        if (this.sumMax < element.minutes) {
          this.sumMax = element.minutes;
        }
  
        // Átlaghoz hozzáadás
        sumAvgList.push(element.minutes);
  
        // Diagram adatainak hozzáadása
        this.simpleChart.push({
          name: this.datepipe.transform(element.date, 'yyyy-MM-dd'),
          value: element.minutes
        });
      }
    });
  
    // Átlag kiszámítása
    if (sumAvgList.length > 0) {
      this.sumAvg = this.sumAll / sumAvgList.length;
    }
  
    // Diagram tisztítása: eltávolítja azokat az elemeket, ahol az érték 0
    this.simpleChart = this.simpleChart.filter(element => element.value > 0);
  }
  
  


  onAdminChange() {
    this.loadStatData();

  }
}


export interface ChartSeries {
  name?: string;
  series?: ChartDatas[];
}
export interface ChartDatas {
  name?: string;
  value?: number;
}
