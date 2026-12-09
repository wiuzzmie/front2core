// LESSON REGISTRY
// ---------------------------------------------------------------
// Every written lesson must be imported and added here.
// A lesson that is in curriculum.js but NOT in this list is shown
// as "Coming soon" in the app.
//
// Each lesson lives in its own folder:
//   week-01/what-is-a-software-system/en.js
//
// Why a manual list? It is explicit: you can see exactly which
// lessons exist by reading one file.

import whatIsASoftwareSystem from './week-01/what-is-a-software-system/en.js';
import frontendVsBackend from './week-01/frontend-vs-backend/en.js';
import whatIsAServer from './week-01/what-is-a-server/en.js';
import whatIsADatabase from './week-02/what-is-a-database/en.js';
import howComponentsCommunicate from './week-02/how-components-communicate/en.js';
import readingArchitectureDiagrams from './week-02/reading-architecture-diagrams/en.js';
import httpAndHttps from './week-03/http-and-https/en.js';
import apiFundamentals from './week-03/api-fundamentals/en.js';
import requestAndResponse from './week-03/request-and-response/en.js';
import httpMethods from './week-04/http-methods/en.js';
import jsonHeadersParameters from './week-04/json-headers-parameters/en.js';
import statusCodesAndServers from './week-04/status-codes-and-servers/en.js';
import databaseFundamentals from './week-05/database-fundamentals/en.js';
import tablesAndRelationships from './week-05/tables-and-relationships/en.js';
import sqlBasics from './week-05/sql-basics/en.js';
import crudEndToEnd from './week-06/crud-end-to-end/en.js';
import frontendBackendCommunication from './week-06/frontend-backend-communication/en.js';
import tracingDataFlow from './week-06/tracing-data-flow/en.js';
import understandingUserRequirements from './week-07/understanding-user-requirements/en.js';
import functionalRequirements from './week-07/functional-requirements/en.js';
import businessLogic from './week-07/business-logic/en.js';
import requirementToFeature from './week-08/requirement-to-feature/en.js';
import understandingWorkflows from './week-08/understanding-workflows/en.js';
import communicatingWithUsersAndTeam from './week-08/communicating-with-users-and-team/en.js';
import hostingAndDeployment from './week-09/hosting-and-deployment/en.js';
import domainsAndDns from './week-09/domains-and-dns/en.js';
import environments from './week-09/environments/en.js';
import environmentVariables from './week-10/environment-variables/en.js';
import readingServerLogs from './week-10/reading-server-logs/en.js';
import debuggingAndTroubleshooting from './week-10/debugging-and-troubleshooting/en.js';
import technicalInvestigation from './week-11/technical-investigation/en.js';
import rootCauseAnalysis from './week-11/root-cause-analysis/en.js';
import problemSolvingApproaches from './week-11/problem-solving-approaches/en.js';
import explainingTechnicalIssues from './week-12/explaining-technical-issues/en.js';
import documentingFindings from './week-12/documenting-findings/en.js';
import finalSystemAssessment from './week-12/final-system-assessment/en.js';

const allLessons = [
  // Week 1
  whatIsASoftwareSystem,
  frontendVsBackend,
  whatIsAServer,
  // Week 2
  whatIsADatabase,
  howComponentsCommunicate,
  readingArchitectureDiagrams,
  // Week 3
  httpAndHttps,
  apiFundamentals,
  requestAndResponse,
  // Week 4
  httpMethods,
  jsonHeadersParameters,
  statusCodesAndServers,
  // Week 5
  databaseFundamentals,
  tablesAndRelationships,
  sqlBasics,
  // Week 6
  crudEndToEnd,
  frontendBackendCommunication,
  tracingDataFlow,
  // Week 7
  understandingUserRequirements,
  functionalRequirements,
  businessLogic,
  // Week 8
  requirementToFeature,
  understandingWorkflows,
  communicatingWithUsersAndTeam,
  // Week 9
  hostingAndDeployment,
  domainsAndDns,
  environments,
  // Week 10
  environmentVariables,
  readingServerLogs,
  debuggingAndTroubleshooting,
  // Week 11
  technicalInvestigation,
  rootCauseAnalysis,
  problemSolvingApproaches,
  // Week 12
  explainingTechnicalIssues,
  documentingFindings,
  finalSystemAssessment,
];

// Keyed by id for quick lookup:
//   lessonContentById['what-is-a-software-system'] → { id, summary, sections, … }
export const lessonContentById = Object.fromEntries(
  allLessons.map((lesson) => [lesson.id, lesson]),
);
