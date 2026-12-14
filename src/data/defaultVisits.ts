import { VisitDataStore } from '../types/wedding';

export const defaultWeddingVisits: VisitDataStore = {
  "totalVisits": 3,
  "byDate": {
    "2026-12-13": 1,
    "2026-12-14": 2
  },
  "byMonth": {
    "2026-12": 3
  },
  "byYear": {
    "2026": 3
  },
  "recentVisits": [
    {
      "id": "v-1797250663132-xmgx",
      "timestamp": "2026-12-14T12:17:43.014Z",
      "date": "2026-12-14",
      "month": "2026-12",
      "year": "2026",
      "page": "/",
      "device": "desktop"
    },
    {
      "id": "v-1797250661700-suz7",
      "timestamp": "2026-12-14T12:17:41.489Z",
      "date": "2026-12-14",
      "month": "2026-12",
      "year": "2026",
      "page": "/",
      "device": "desktop"
    },
    {
      "id": "visit-init",
      "timestamp": "2026-12-13T00:00:00.000Z",
      "date": "2026-12-13",
      "month": "2026-12",
      "year": "2026",
      "page": "/",
      "device": "desktop"
    }
  ]
};
