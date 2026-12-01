import * as React from 'react';
import { Body, Container, Page, TabNavigation, TabNavigationItem } from '@walmart/ld-kit';

type CreativeTab = 'assets' | 'shop-builder';

export function CreativePage() {
  const [tab, setTab] = React.useState<CreativeTab>('assets');

  return (
    <Page title="Creative studio">
      <Container>
        <TabNavigation pattern="tablist" aria-label="Creative studio sections">
          <TabNavigationItem isCurrent={tab === 'assets'} onClick={() => setTab('assets')}>
            Creative assets
          </TabNavigationItem>
          <TabNavigationItem isCurrent={tab === 'shop-builder'} onClick={() => setTab('shop-builder')}>
            Shop Builder
          </TabNavigationItem>
        </TabNavigation>
        {tab === 'assets' ? (
          <Body>Creative assets for your campaigns. Full asset library comes in the next slice.</Body>
        ) : (
          <Body>
            Build a landing page for your brand shop. Products are hosted on walmart.com to drive traffic to it.
          </Body>
        )}
      </Container>
    </Page>
  );
}
