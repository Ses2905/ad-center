import * as React from "react";
import { Body, Button, Icon, IconButton, Popover } from "@walmart/ld-kit";
import '../styles/campaigns.css';

export type CampaignRecommendation = {
  kind: 'recommendation' | 'tip';
  text: string;
};

type RecommendationsControlProps = {
  campaignName: string;
  recommendations: CampaignRecommendation[];
  onView: (recommendation: CampaignRecommendation) => void;
};

export function RecommendationsControl({ campaignName, recommendations, onView }: RecommendationsControlProps) {
  const [open, setOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement>(null);

  if (recommendations.length === 0) return null;

  return (
    <Popover
      isOpen={open}
      triggerRef={triggerRef}
      onClose={() => setOpen(false)}
      a11yContentLabel={`Recommendations for ${campaignName}`}
      content={
        <div className="recommendations-popover">
          <Body>Recommendations</Body>
          {recommendations.map((item) => (
            <div key={item.text} className="recommendations-popover-row">
              <Body>{item.kind === 'recommendation' ? `Recommendation: ${item.text}` : `Tip: ${item.text}`}</Body>
              <Button variant="tertiary" onClick={() => { setOpen(false); onView(item); }}>View</Button>
            </div>
          ))}
        </div>
      }
    >
      <IconButton
        ref={triggerRef}
        a11yLabel={`Recommendations (${recommendations.length}) for ${campaignName}`}
        onClick={() => setOpen((value) => !value)}
      >
        <Icon name="Flash" decorative />
      </IconButton>
    </Popover>
  );
}
