// LESSON REGISTRY
// ---------------------------------------------------------------
// Every written lesson must be imported and added here.
// A lesson that is in curriculum.js but NOT in this list is shown
// as "Coming soon" in the app.
//
// Each lesson lives in its own folder with one file per language:
//   week-01/what-is-a-software-system/en.js   (required)
//   week-01/what-is-a-software-system/ms.js   (optional: falls back to English)
//
// Why a manual list? It is explicit: you can see exactly which
// lessons exist by reading one file.

import whatIsASoftwareSystemEn from './week-01/what-is-a-software-system/en.js';
import whatIsASoftwareSystemMs from './week-01/what-is-a-software-system/ms.js';
import frontendVsBackendEn from './week-01/frontend-vs-backend/en.js';
import frontendVsBackendMs from './week-01/frontend-vs-backend/ms.js';
import whatIsAServerEn from './week-01/what-is-a-server/en.js';
import whatIsAServerMs from './week-01/what-is-a-server/ms.js';
import whatIsADatabaseEn from './week-02/what-is-a-database/en.js';
import whatIsADatabaseMs from './week-02/what-is-a-database/ms.js';
import howComponentsCommunicateEn from './week-02/how-components-communicate/en.js';
import howComponentsCommunicateMs from './week-02/how-components-communicate/ms.js';
import readingArchitectureDiagramsEn from './week-02/reading-architecture-diagrams/en.js';
import readingArchitectureDiagramsMs from './week-02/reading-architecture-diagrams/ms.js';
import httpAndHttpsEn from './week-03/http-and-https/en.js';
import httpAndHttpsMs from './week-03/http-and-https/ms.js';
import apiFundamentalsEn from './week-03/api-fundamentals/en.js';
import apiFundamentalsMs from './week-03/api-fundamentals/ms.js';
import requestAndResponseEn from './week-03/request-and-response/en.js';
import requestAndResponseMs from './week-03/request-and-response/ms.js';

const allLessons = [
  // Week 1
  { en: whatIsASoftwareSystemEn, ms: whatIsASoftwareSystemMs },
  { en: frontendVsBackendEn, ms: frontendVsBackendMs },
  { en: whatIsAServerEn, ms: whatIsAServerMs },
  // Week 2
  { en: whatIsADatabaseEn, ms: whatIsADatabaseMs },
  { en: howComponentsCommunicateEn, ms: howComponentsCommunicateMs },
  { en: readingArchitectureDiagramsEn, ms: readingArchitectureDiagramsMs },
  // Week 3
  { en: httpAndHttpsEn, ms: httpAndHttpsMs },
  { en: apiFundamentalsEn, ms: apiFundamentalsMs },
  { en: requestAndResponseEn, ms: requestAndResponseMs },
];

// Keyed by id for quick lookup:
//   lessonContentById['what-is-a-software-system'] → { en: {...}, ms: {...} }
export const lessonContentById = Object.fromEntries(
  allLessons.map((translations) => [translations.en.id, translations]),
);
