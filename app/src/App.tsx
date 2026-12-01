import * as React from 'react';
import { useInitializeTheming } from '@walmart/ld-kit/theming';
import { useInitializeStore } from '@walmart/ld-kit/store';
import { A11yAnnouncementProvider, A11yDevAssertions } from '@walmart/ld-kit';
import '@walmart/ld-kit/styles.css';
import { AppShell } from './components/AppShell';
import { routeFromHash, type RouteId } from './components/navigation';
import { CampaignsPage } from "./pages/CampaignsPage";
import { CreativePage } from "./pages/CreativePage";
import { HomePage } from './pages/HomePage';
import { PlaceholderPage } from './pages/PlaceholderPage';

const ROUTE_TITLES: Record<RouteId, string> = {
  home: 'Welcome back, Riley',
  campaigns: 'Campaigns',
  reports: 'Reports',
  recommendations: 'Recommendations',
  creative: 'Creative studio',
  audiences: 'Audiences',
  tools: 'Tools',
};

export default function App() {
  useInitializeTheming('Walmart', ['Walmart'] as const);
  useInitializeStore();

  const [route, setRoute] = React.useState<RouteId>(() => routeFromHash(window.location.hash));

  React.useEffect(() => {
    const onHash = () => setRoute(routeFromHash(window.location.hash));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = React.useCallback((next: RouteId) => {
    window.location.hash = `#${next}`;
  }, []);

  return (
    <A11yAnnouncementProvider>
      <A11yDevAssertions />
      <AppShell route={route} onNavigate={navigate}>
        {route === 'home' && <HomePage />}
        {route === "campaigns" && <CampaignsPage />}
        {route === "creative" && <CreativePage />}
        {route !== "home" && route !== "creative" && route !== "campaigns" && <PlaceholderPage title={ROUTE_TITLES[route]} />}
      </AppShell>
    </A11yAnnouncementProvider>
  );
}
