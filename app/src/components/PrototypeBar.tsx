import * as React from 'react';
import { Body, Button, Tag } from '@walmart/ld-kit';
import '../styles/shell.css';

const CONTROL_GROUPS: { title: string; options: string[] }[] = [
  { title: 'User type', options: ['Internal Walmart', 'Advertiser · Brand owner', 'Advertiser · Non brand owner'] },
  { title: 'Scenario', options: ['New', 'Inactive-lapsed', 'Active returning'] },
  { title: 'Nav option', options: ['Option 1', 'Option 2', 'Option 3'] },
  { title: 'Page view', options: ['Separate', 'Combined'] },
  { title: 'Sign-in', options: ['Start sign-in flow'] },
  { title: 'Session', options: ['New session'] },
];

export function PrototypeBar() {
  const [open, setOpen] = React.useState(false);

  return (
    <section className="prototype-bar" aria-label="Prototype">
      <div className="prototype-bar-row">
        <Tag>PROTOTYPE</Tag>
        <Body>Proposed navigation · Illustrative data</Body>
        <Button variant="secondary" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
          Prototype controls
        </Button>
      </div>
      {open ? (
        <div className="prototype-controls" role="region" aria-label="Prototype controls">
          {CONTROL_GROUPS.map((group) => (
            <div key={group.title} className="prototype-controls-group">
              <Body>{group.title}</Body>
              <div className="prototype-controls-options">
                {group.options.map((option) => (
                  <Button key={option} variant="tertiary" disabled>
                    {option}
                  </Button>
                ))}
              </div>
            </div>
          ))}
          <Body>These controls are wired up as each screen is rebuilt in React.</Body>
        </div>
      ) : null}
    </section>
  );
}
