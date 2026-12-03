// Publications. Add new papers at the top; set `url` once a DOI / proceedings link exists.

export type PubStatus = 'accepted' | 'presented' | 'published';

export interface Publication {
  title: string;
  venue: string;
  venueUrl?: string;
  role: 'First Author' | 'Co-author';
  status: PubStatus;
  statusLabel: string;
  date: string;
  url?: string;
  topics: string[];
}

export const publications: Publication[] = [
  {
    title: 'A Hybrid Learned–Classical System for Sub-Pixel Navigation-Error Recovery in Cross-Magnification SEM Wafer Inspection',
    venue: 'AIDL-HCSY 2027',
    venueUrl: 'https://aidlhcsy.thapar.edu/',
    role: 'First Author',
    status: 'accepted',
    statusLabel: 'Accepted · to be presented Jan 2027',
    date: 'Jan 2027',
    topics: ['SEM wafer inspection', 'Sub-pixel navigation-error recovery', 'Hybrid learned–classical'],
  },
  {
    title: 'Shared-DSP QRS Detection and CNN Arrhythmia Classification on a Zynq FPGA',
    venue: 'AIDL-HCSY 2027',
    venueUrl: 'https://aidlhcsy.thapar.edu/',
    role: 'First Author',
    status: 'accepted',
    statusLabel: 'Accepted · to be presented Jan 2027',
    date: 'Jan 2027',
    topics: ['Zynq FPGA', 'Shared DSP', 'QRS detection', 'CNN arrhythmia classification'],
  },
  {
    title: 'A Skewed-Bank, Ping-Pong Corner-Turn Memory Architecture for Conflict-Free Range-Doppler Reordering in FMCW Radar Pipelines',
    venue: 'IEEE DELCON 2026',
    venueUrl: 'https://www.bits-pilani.ac.in/delcon2026/',
    role: 'Co-author',
    status: 'presented',
    statusLabel: 'Presented · Nov 2026',
    date: 'Nov 2026',
    topics: ['Memory architecture', 'Corner-turn memory', 'FMCW radar'],
  },
];
