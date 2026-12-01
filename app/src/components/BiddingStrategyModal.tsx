import * as React from 'react';
import { Body, Button, FormGroup, Modal, Radio, Tag, TextField } from '@walmart/ld-kit';
import '../styles/campaigns.css';

export type BiddingStrategy = 'Target ROAS' | 'Dynamic bidding - Maximize orders' | 'Fixed bidding';

type BiddingStrategyModalProps = {
  isOpen: boolean;
  campaignName: string;
  currentStrategy: BiddingStrategy;
  currentRoasTarget: string;
  recommendation?: string;
  onClose: () => void;
  onSave: (strategy: BiddingStrategy, roasTarget: string) => void;
};

export function BiddingStrategyModal({
  isOpen,
  campaignName,
  currentStrategy,
  currentRoasTarget,
  recommendation,
  onClose,
  onSave,
}: BiddingStrategyModalProps) {
  const [strategy, setStrategy] = React.useState<BiddingStrategy>(currentStrategy);
  const [roasTarget, setRoasTarget] = React.useState(currentRoasTarget);

  React.useEffect(() => {
    if (isOpen) {
      setStrategy(currentStrategy);
      setRoasTarget(currentRoasTarget);
    }
  }, [isOpen, currentStrategy, currentRoasTarget]);

  return (
    <Modal
      title="Bidding strategy"
      isOpen={isOpen}
      onClose={onClose}
      actions={
        <>
          <Button variant="tertiary" onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={() => onSave(strategy, roasTarget)}>Save</Button>
        </>
      }
    >
      <Body>{campaignName}</Body>
      <FormGroup label="Bidding strategy" helperText="Choose the strategy that best suits your business goals.">
        {recommendation ? (
          <div className="bidding-recommendation">
            <Body>{`Recommendation: ${recommendation}. Potentially increase your sales following the learning period.`}</Body>
            <Button variant="secondary" onClick={() => setStrategy('Target ROAS')}>Apply</Button>
          </div>
        ) : null}
        <Radio
          name="bidding-strategy"
          label={<span>Target ROAS <Tag>Alpha</Tag></span>}
          checked={strategy === 'Target ROAS'}
          onChange={() => setStrategy('Target ROAS')}
        />
        {strategy === 'Target ROAS' ? (
          <TextField
            label="ROAS target"
            value={roasTarget}
            onChange={(event) => setRoasTarget(event.target.value)}
          />
        ) : null}
        <Radio
          name="bidding-strategy"
          label={<span>Dynamic bidding - Maximize orders <Tag>Beta</Tag></span>}
          checked={strategy === 'Dynamic bidding - Maximize orders'}
          onChange={() => setStrategy('Dynamic bidding - Maximize orders')}
        />
        <Body>We will automatically raise and lower your bids based on the likelihood of a sale.</Body>
        <Radio
          name="bidding-strategy"
          label="Fixed bidding"
          checked={strategy === 'Fixed bidding'}
          onChange={() => setStrategy('Fixed bidding')}
        />
      </FormGroup>
    </Modal>
  );
}
