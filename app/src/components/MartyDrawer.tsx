import * as React from 'react';
import { AgentFramework, Body, Button, Heading, MetricGroup, TextField } from '@walmart/ld-kit';
import '../styles/shell.css';

type MartyDrawerProps = {
  onClose: () => void;
};

export function MartyDrawer({ onClose }: MartyDrawerProps) {
  const [message, setMessage] = React.useState('');

  return (
    <AgentFramework
      title="Marty"
      titleAs="h2"
      titleSize="medium"
      a11yLabel="Marty assistant"
      onClose={onClose}
      closeLabel="Close Marty"
    >
      <div className="marty-body">
        <Heading as="h3">Hi, Riley</Heading>
        <Body>I am Marty, your AI advertising assistant. I can help you launch campaigns, get insights, and find answers.</Body>
        <div className="marty-overview">
          <Heading as="h4">Campaigns overview</Heading>
          <Body>Last week vs prior week</Body>
          <MetricGroup
            a11yLabel="Campaigns overview last week"
            metrics={[
              { title: 'Sales', value: '$42.8K', variant: 'positiveUp', textLabel: 'Up 12%' },
              { title: 'ROAS', value: '4.2x', variant: 'positiveUp', textLabel: 'Up 3%' },
              { title: 'Ad spend', value: '$9.1K', variant: 'neutral', textLabel: 'Up 4%' },
            ]}
          />
        </div>
        <div className="marty-input">
          <TextField
            label="How can I help?"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
          <Button variant="secondary" disabled={message.trim().length === 0} onClick={() => setMessage('')}>
            Send
          </Button>
        </div>
      </div>
    </AgentFramework>
  );
}
