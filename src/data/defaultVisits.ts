import { VisitDataStore } from '../types/wedding';

export const defaultWeddingVisits: VisitDataStore = {
  totalVisits: 1,
  byDate: {
    '2026-12-13': 1,
  },
  byMonth: {
    '2026-12': 1,
  },
  byYear: {
    '2026': 1,
  },
  recentVisits: [
    {
      id: 'visit-init',
      timestamp: '2026-12-13T00:00:00.000Z',
      date: '2026-12-13',
      month: '2026-12',
      year: '2026',
      page: '/',
      device: 'desktop',
    },
  ],
};
