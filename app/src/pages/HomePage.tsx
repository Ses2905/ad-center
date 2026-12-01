import * as React from 'react';
import { Container, Metric, MetricGroup, Page } from '@walmart/ld-kit';

export function HomePage() {
  return (
    <Page title="Welcome back, Riley">
      <Container>
        <MetricGroup
          a11yLabel="Last 7 days results"
          metrics={[
            { title: 'Ad-driven sales', value: '$42.8K', variant: 'positiveUp', textLabel: 'Up 12%', timescope: 'Last 7 days' },
            { title: 'ROAS', value: '4.2x', variant: 'positiveUp', textLabel: 'Up 3%', timescope: 'Last 7 days' },
            { title: 'Click-through rate', value: '0.48%', variant: 'positiveUp', textLabel: 'Up 2%', timescope: 'Last 7 days' },
          ]}
        />
      </Container>
    </Page>
  );
}
