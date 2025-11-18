import type { IRequests } from '../types/request.types';
import Audit from './audit';
// Import all API services
import Auth from './auth';
import BoardGovernance from './board-governance';
import CarbonSystem from './carbon-system';
import ChainSight from './chain-sight';
import Chatbot from './chatbot';
import Components from './components';
import Connectors from './connectors';
import CSRD from './csrd';
import DataQuality from './data-quality';
import Decarbonization from './decarbonization';
import DecisionSight from './decision-sight';
import DocumentAnalyzer from './document-analyzer';
import DocVault from './docvault';
import EmissionFactorSearch from './emission-factor-search';
import FinanceGuard from './finance-guard';
import GenAI from './genai';
import ISSB from './issb';
import LLMDeployment from './llm-deployment';
import Logs from './logs';
import Notification from './notification';
import PCAF from './pcaf';
import PDFExtraction from './pdf-extraction';
import Permissions from './permissions';
import PolicyManagement from './policy-management';
import PredictEmission from './predict-emission';
import QaManagement from './qaip-management';
import ReportSystem from './report-system';
import Roles from './roles';
import S1 from './s1';
import S2 from './s2';
import S2Debug from './s2-debug';
import S3 from './s3';
import StrategyManagement from './strategy-management';
import Support from './support';
import Sustain360 from './sustain360';
import SustainableSupplyChain from './sustainable-supply-chain';
import Task from './task';
import TimeTracking from './time-tracking';

export const Requests: IRequests = {
  Auth: new Auth(),
  ChainSight: new ChainSight(),
  Connectors: new Connectors(),
  CSRD: new CSRD(),
  Notification: new Notification(),
  S1: new S1(),
  S2: new S2(),
  S3: new S3(),
  ReportSystem: new ReportSystem(),
  Support: new Support(),
  Sustain360: new Sustain360(),
  Task: new Task(),
  Chatbot: new Chatbot(),
  BoardGovernance: new BoardGovernance(),
  DataQuality: new DataQuality(),
  S2Debug: new S2Debug(),
  Decarbonization: new Decarbonization(),
  DocumentAnalyzer: new DocumentAnalyzer(),
  LLMDeployment: new LLMDeployment(),
  PCAF: new PCAF(),
  PDFExtraction: new PDFExtraction(),
  PredictEmission: new PredictEmission(),
  StrategyManagement: new StrategyManagement(),
  SustainableSupplyChain: new SustainableSupplyChain(),
  DecisionSight: new DecisionSight(),
  DocVault: new DocVault(),
  ISSB: new ISSB(),
  GenAI: new GenAI(),
  FinanceGuard: new FinanceGuard(),
  EmissionFactorSearch: new EmissionFactorSearch(),
  Audit: new Audit(),
  TimeTracking: new TimeTracking(),
  PolicyManagement: new PolicyManagement(),
  Roles: new Roles(),
  Permissions: new Permissions(),
  Components: new Components(),
  Logs: new Logs(),
  QaManagement: new QaManagement(),
  CarbonSystem: new CarbonSystem(),
};

export default Requests;
