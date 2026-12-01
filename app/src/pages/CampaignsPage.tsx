import * as React from 'react';
import {
  Container,
  DataTableCell,
  DataTableCellStatus,
  Page,
  Select,
  Tag,
  TextField,
  MetricGroup,
} from '@walmart/ld-kit';
import { BiddingStrategyModal, type BiddingStrategy } from '../components/BiddingStrategyModal';
import { RecommendationsControl, type CampaignRecommendation } from '../components/RecommendationsControl';
import '../styles/campaigns.css';

type Campaign = {
  id: string;
  name: string;
  status: 'Live' | 'Paused';
  startDate: string;
  dailyBudget: number;
  strategy: BiddingStrategy;
  roasTarget: string;
  pacing: 'On pace' | 'Ahead of pace' | 'Behind pace';
  spendToDate: number;
  campaignType: string;
  recommendations: CampaignRecommendation[];
};

const INITIAL_CAMPAIGNS: Campaign[] = [
  {
    id: 'cmp-1',
    name: 'WypAll_Wipers_Powerclean_X80_SP_Nonbranded',
    status: 'Paused',
    startDate: '07/01/2025',
    dailyBudget: 50,
    strategy: 'Dynamic bidding - Maximize orders',
    roasTarget: '',
    pacing: 'On pace',
    spendToDate: 1240,
    campaignType: 'Sponsored Products',
    recommendations: [],
  },
  {
    id: 'cmp-2',
    name: 'FACIAL_Assort_Branded_Manual_Dynamic',
    status: 'Paused',
    startDate: '07/01/2025',
    dailyBudget: 50,
    strategy: 'Dynamic bidding - Maximize orders',
    roasTarget: '',
    pacing: 'Behind pace',
    spendToDate: 620,
    campaignType: 'Sponsored Products',
    recommendations: [],
  },
  {
    id: 'cmp-3',
    name: 'Scott,Cottonelle_Bath Tissue_SP_branded_Longtail',
    status: 'Paused',
    startDate: '07/01/2025',
    dailyBudget: 50,
    strategy: 'Fixed bidding',
    roasTarget: '',
    pacing: 'On pace',
    spendToDate: 980,
    campaignType: 'Sponsored Products',
    recommendations: [],
  },
  {
    id: 'cmp-4',
    name: 'BATH_hero_13217_SP_Auto_dynamic',
    status: 'Live',
    startDate: '06/05/2025',
    dailyBudget: 50,
    strategy: 'Dynamic bidding - Maximize orders',
    roasTarget: '',
    pacing: 'Ahead of pace',
    spendToDate: 1710,
    campaignType: 'Sponsored Products',
    recommendations: [
      { kind: 'recommendation', text: 'Switch to Target ROAS' },
      { kind: 'tip', text: 'TROAS eligible' },
    ],
  },
  {
    id: 'cmp-5',
    name: 'FACIAL_Kleenex_03076_SP_Branded_Hero',
    status: 'Paused',
    startDate: '06/26/2025',
    dailyBudget: 50,
    strategy: 'Dynamic bidding - Maximize orders',
    roasTarget: '',
    pacing: 'On pace',
    spendToDate: 430,
    campaignType: 'Sponsored Products',
    recommendations: [],
  },
  {
    id: 'cmp-6',
    name: 'MFT_Hero_1840_spAuto_Dynamic',
    status: 'Live',
    startDate: '11/05/2025',
    dailyBudget: 61,
    strategy: 'Target ROAS',
    roasTarget: '4.00',
    pacing: 'Ahead of pace',
    spendToDate: 2140,
    campaignType: 'Sponsored Products',
    recommendations: [],
  },
];

const currency = (value: number) => `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

function biddingLabel(campaign: Campaign) {
  if (campaign.strategy === 'Target ROAS') return `Target ROAS (set at ${campaign.roasTarget})`;
  return campaign.strategy;
}

export function CampaignsPage() {
  const [campaigns, setCampaigns] = React.useState<Campaign[]>(INITIAL_CAMPAIGNS);
  const [query, setQuery] = React.useState('');
  const [status, setStatus] = React.useState<'All' | 'Live' | 'Paused'>('All');
  const [editingId, setEditingId] = React.useState<string | null>(null);

  const rows = campaigns.filter((campaign) => {
    const matchesQuery = campaign.name.toLowerCase().includes(query.trim().toLowerCase());
    const matchesStatus = status === 'All' || campaign.status === status;
    return matchesQuery && matchesStatus;
  });

  const editing = campaigns.find((campaign) => campaign.id === editingId) ?? null;
  const editingRecommendation = editing?.recommendations.find((item) => item.kind === 'recommendation');

  const saveBidding = (id: string, strategy: BiddingStrategy, roasTarget: string) => {
    setCampaigns((prev) => prev.map((campaign) => (campaign.id === id ? { ...campaign, strategy, roasTarget } : campaign)));
    setEditingId(null);
  };

  return (
    <Page title="Campaigns">
      <Container>
        <MetricGroup
          a11yLabel="Performance summary"
          metrics={[
            { title: 'ROAS', value: '4.2x', variant: 'positiveUp', textLabel: 'Up 3%', timescope: 'Last 30 days' },
            { title: 'Ad spend', value: '$27.14K', variant: 'neutral', textLabel: 'Up 8.2%', timescope: 'Last 30 days' },
            { title: 'Total attributed sales', value: '$114.2K', variant: 'positiveUp', textLabel: 'Up 12%', timescope: 'Last 30 days' },
          ]}
        />

        <div className="campaigns-filters">
          <TextField
            label="Search campaigns"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <Select
            label="Status"
            value={status}
            onChange={(event) => setStatus(event.target.value as 'All' | 'Live' | 'Paused')}
          >
            <option value="All">All statuses</option>
            <option value="Live">Live</option>
            <option value="Paused">Paused</option>
          </Select>
        </div>

        <div className="campaigns-table-wrap">
          <table className="campaigns-table">
            <caption>Manage your campaigns ({rows.length})</caption>
            <thead>
              <tr>
                <th scope="col">Campaign name</th>
                <th scope="col">Status</th>
                <th scope="col">Start date</th>
                <th scope="col">Daily budget</th>
                <th scope="col">Bidding strategy</th>
                <th scope="col">Pacing</th>
                <th scope="col">Spend to date</th>
                <th scope="col">Campaign type</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((campaign) => (
                <tr key={campaign.id}>
                  <DataTableCell>
                    <div className="campaigns-name-row">
                      <span className="campaigns-name">{campaign.name}</span>
                      <RecommendationsControl
                        campaignName={campaign.name}
                        recommendations={campaign.recommendations}
                        onView={(item) => {
                          if (item.kind === 'recommendation') setEditingId(campaign.id);
                        }}
                      />
                    </div>
                  </DataTableCell>
                  <DataTableCellStatus>
                    <Tag>{campaign.status}</Tag>
                  </DataTableCellStatus>
                  <DataTableCell>{campaign.startDate}</DataTableCell>
                  <DataTableCell variant="numeric">{currency(campaign.dailyBudget)}</DataTableCell>
                  <DataTableCell>{biddingLabel(campaign)}</DataTableCell>
                  <DataTableCell>{campaign.pacing}</DataTableCell>
                  <DataTableCell variant="numeric">{currency(campaign.spendToDate)}</DataTableCell>
                  <DataTableCell>{campaign.campaignType}</DataTableCell>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {editing ? (
          <BiddingStrategyModal
            isOpen
            campaignName={editing.name}
            currentStrategy={editing.strategy}
            currentRoasTarget={editing.roasTarget || '4.00'}
            recommendation={editingRecommendation?.text}
            onClose={() => setEditingId(null)}
            onSave={(strategy, roasTarget) => saveBidding(editing.id, strategy, roasTarget)}
          />
        ) : null}
      </Container>
    </Page>
  );
}
