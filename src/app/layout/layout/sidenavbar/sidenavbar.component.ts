import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { SIDE_NAV_MENU, NavItem } from '../sidenav.menu';

@Component({
  selector: 'app-sidenavbar',
  templateUrl: './sidenavbar.component.html',
  styleUrls: ['./sidenavbar.component.scss']
})
export class SidenavbarComponent implements OnInit {
  navItems: NavItem[] = SIDE_NAV_MENU;
  constructor(private router: Router) { }

  ngOnInit() {
  }


  getActiveLink(link): boolean {
    if (this.router.url) {
      return this.router.url.includes(link);
    }
    return false;
  }
}
