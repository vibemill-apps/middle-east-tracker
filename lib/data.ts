export interface Metric {
  label: string;
  value: string | number;
  trend?: 'up' | 'down' | 'neutral';
  color?: string;
}

export interface Incident {
  id: string;
  date: string;
  location: string;
  type: 'airstrike' | 'drone' | 'missile' | 'ground' | 'naval';
  description: string;
  casualties?: number;
  source: string;
}

export interface TimelineEvent {
  date: string;
  title: string;
  description: string;
}

export interface Region {
  id: string;
  name: string;
  lat: number;
  lng: number;
  status: 'active' | 'ceasefire' | 'under_attack' | 'diplomatic';
  casualties?: number;
}

export const metrics: Metric[] = [
  { label: 'Strikes Today', value: 12, trend: 'up', color: 'red' },
  { label: 'Active Fronts', value: 3, trend: 'neutral', color: 'amber' },
  { label: 'Casualties (24h)', value: 47, trend: 'up', color: 'red' },
  { label: 'Diplomatic Status', value: 'Critical', color: 'red' },
  { label: 'Vessels Threatened', value: 8, trend: 'up', color: 'amber' },
];

export const incidents: Incident[] = [
  { id: '1', date: '2026-06-28', location: 'Bahrain', type: 'drone', description: 'Iranian drone strike on military base', casualties: 12, source: 'NPR' },
  { id: '2', date: '2026-06-28', location: 'Kuwait', type: 'missile', description: 'Missile attack on oil refinery', casualties: 5, source: 'NPR' },
  { id: '3', date: '2026-06-27', location: 'Israel-Lebanon border', type: 'airstrike', description: 'Hezbollah rocket attack on northern Israel', casualties: 3, source: 'NPR' },
  { id: '4', date: '2026-06-27', location: 'Strait of Hormuz', type: 'naval', description: 'US Navy intercepts Iranian speedboats', casualties: 0, source: 'NPR' },
  { id: '5', date: '2026-06-26', location: 'Tehran', type: 'airstrike', description: 'US airstrike on IRGC facility', casualties: 20, source: 'NPR' },
];

export const timeline: TimelineEvent[] = [
  { date: '2026-06-28', title: 'Iran strikes Bahrain and Kuwait', description: 'Tehran launched drone and missile attacks on Bahrain and Kuwait, threatening to halt negotiations.' },
  { date: '2026-06-27', title: 'Hezbollah escalation', description: 'Violence between Israel and Hezbollah escalates with cross-border attacks.' },
  { date: '2026-06-26', title: 'US airstrikes on Iran', description: 'US conducts airstrikes on Iranian Revolutionary Guard facilities in response to earlier attacks.' },
  { date: '2026-06-25', title: 'Negotiations stall', description: 'Iran halts negotiations with US, citing lack of progress.' },
];

export const regions: Region[] = [
  { id: 'ir', name: 'Iran', lat: 32.4279, lng: 53.6880, status: 'active', casualties: 20 },
  { id: 'il', name: 'Israel', lat: 31.0461, lng: 34.8516, status: 'under_attack', casualties: 3 },
  { id: 'lb', name: 'Lebanon', lat: 33.8547, lng: 35.8623, status: 'active', casualties: 0 },
  { id: 'bh', name: 'Bahrain', lat: 26.0667, lng: 50.5577, status: 'under_attack', casualties: 12 },
  { id: 'kw', name: 'Kuwait', lat: 29.3117, lng: 47.4818, status: 'under_attack', casualties: 5 },
  { id: 'ho', name: 'Strait of Hormuz', lat: 26.5, lng: 56.0, status: 'active', casualties: 0 },
];
// good enough
// adjust
// hmm
// works
