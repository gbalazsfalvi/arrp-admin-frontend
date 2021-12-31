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


];
