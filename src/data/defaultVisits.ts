import { VisitDataStore } from '../types/wedding';

export const defaultWeddingVisits: VisitDataStore = {
  "totalVisits": 2,
  "byDate": {
    "2026-12-13": 1,
    "2026-12-14": 1
  },
  "byMonth": {
    "2026-12": 2
  },
  "byYear": {
    "2026": 2
  },
  "recentVisits": [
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
