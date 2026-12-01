import * as React from 'react';
import { Icon, type SidebarShellMenuItem } from '@walmart/ld-kit';

export type RouteId =
  | 'home'
  | 'campaigns'
  | 'reports'
  | 'recommendations'
  | 'creative'
  | 'audiences'
  | 'tools';

const ROUTE_IDS: RouteId[] = [
  'home',
  'campaigns',
  'reports',
  'recommendations',
  'creative',
  'audiences',
  'tools',
];

export function routeFromHash(hash: string): RouteId {
  const candidate = hash.replace(/^#/, '').split('/')[0] as RouteId;
  return ROUTE_IDS.includes(candidate) ? candidate : 'home';
}

function navIcon(name: string) {
  return function NavIcon() {
    return React.createElement(Icon, { name, decorative: true });
  };
}

export const NAV_ITEMS: SidebarShellMenuItem[] = [
  { id: 'home', label: 'Home', Icon: navIcon('Home'), route: 'home' },
  { id: 'campaigns', label: 'Campaigns', Icon: navIcon('MegaphoneFill'), route: 'campaigns' },
  { id: 'reports', label: 'Reports', Icon: navIcon('Reports'), route: 'reports' },
  { id: 'recommendations', label: 'Recommendations', Icon: navIcon('Flash'), route: 'recommendations' },
  { id: 'creative', label: 'Creative studio', Icon: navIcon('Image'), route: 'creative' },
  { id: 'audiences', label: 'Audiences', Icon: navIcon('Users'), route: 'audiences' },
  { id: 'tools', label: 'Tools', Icon: navIcon('SchedulingTools'), route: 'tools' },
];
