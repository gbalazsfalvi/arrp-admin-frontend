export interface NavItem {
  displayName: string;
  disabled?: boolean;
  fontAwesome?: boolean;
  iconName?: string;
  route?: string;
  children?: NavItem[];
}

export const SIDE_NAV_MENU: NavItem[] = [
  {
    displayName: 'menu.home',
    iconName: 'home',
    route: '/home'
  },
  /* {
    displayName: 'menu.search-properties',
    fontAwesome: true,
    iconName: 'fa-search',
    route: '/project-details'
  }, */
  {
    displayName: 'menu.admin-management.admin',
    fontAwesome: true,
    iconName: 'fa-user-shield',
    route: '/admins'
  },
  {
    displayName: 'menu.admin-management.user',
    fontAwesome: true,
    iconName: 'fa-users',
    route: '/users'
  },
  {
    displayName: 'menu.admin-management.banlist',
    fontAwesome: true,
    iconName: 'fa-ban',
    route: '/banlist'
  },
  {
    displayName: 'menu.admin-management.job',
    fontAwesome: true,
    iconName: 'fa-user-md',
    route: '/jobs'
  },
  {
    displayName: 'menu.admin-management.cars',
    fontAwesome: true,
    iconName: 'fa-car',
    route: '/cars'
  },

];
