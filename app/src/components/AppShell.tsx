import * as React from 'react';
import { Body, Button, Icon, IconButton, Masthead, Popover, SidebarShell } from '@walmart/ld-kit';
import { WALMART_CONNECT_LOGO } from '../assets/logo';
import { MartyDrawer } from './MartyDrawer';
import { PrototypeBar } from './PrototypeBar';
import { NAV_ITEMS, type RouteId } from './navigation';
import '../styles/shell.css';

type AppShellProps = {
  route: RouteId;
  onNavigate: (route: RouteId) => void;
  children: React.ReactNode;
};

function AccountMenu() {
  const [open, setOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement>(null);

  return (
    <Popover
      isOpen={open}
      triggerRef={triggerRef}
      onClose={() => setOpen(false)}
      a11yContentLabel="Account menu"
      content={
        <div className="account-menu">
          <Body>Riley Scherer</Body>
          <Button variant="tertiary">Manage profile and account</Button>
          <Button variant="tertiary">Log out</Button>
        </div>
      }
    >
      <Button ref={triggerRef} variant="tertiary" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        Account
      </Button>
    </Popover>
  );
}

export function AppShell({ route, onNavigate, children }: AppShellProps) {
  const [martyOpen, setMartyOpen] = React.useState(false);

  return (
    <div className="app-shell">
      <Masthead
        a11yLabel="Walmart Connect Ad Center"
        appName="Ad Center"
        appLogo={WALMART_CONNECT_LOGO}
        appLogoAlt="Walmart Connect"
        leftSlot={
          <div className="app-shell-context">
            <IconButton a11yLabel="Toggle navigation">
              <Icon name="Menu" decorative />
            </IconButton>
            <Body>Sponsored Search</Body>
            <Button variant="tertiary" leading={<Icon name="ChevronDown" decorative />}>
              Northwind Goods
            </Button>
          </div>
        }
        rightSlot={
          <div className="app-shell-actions">
            <Button variant="tertiary" leading={<Icon name="ChevronDown" decorative />}>English</Button>
            <Button variant="tertiary" leading={<Icon name="Feedback" decorative />}>Feedback</Button>
            <Button variant="tertiary" leading={<Icon name="InfoCircle" decorative />}>Help</Button>
            <Button variant="tertiary">All products</Button>
            <Button variant="secondary" onClick={() => setMartyOpen((open) => !open)} aria-expanded={martyOpen}>
              Ask Marty
            </Button>
            <AccountMenu />
          </div>
        }
      />
      <PrototypeBar />
      <div className="app-shell-body">
        <SidebarShell
          aria-label="Primary navigation"
          menuItems={NAV_ITEMS}
          activeMenuItem={route}
          onMenuItemClick={(_itemId, nextRoute) => {
            if (nextRoute) onNavigate(nextRoute as RouteId);
          }}
          expanded
        />
        <div className="app-shell-content">{children}</div>
        {martyOpen ? (
          <aside className="app-shell-marty" aria-label="Marty assistant">
            <MartyDrawer onClose={() => setMartyOpen(false)} />
          </aside>
        ) : null}
      </div>
    </div>
  );
}
