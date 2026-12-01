import * as React from 'react';
import { Container, Page, Body } from '@walmart/ld-kit';

type PlaceholderPageProps = {
  title: string;
};

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <Page title={title}>
      <Container>
        <Body>This section is in the next React slice.</Body>
      </Container>
    </Page>
  );
}
