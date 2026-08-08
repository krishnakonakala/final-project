export type FrameworkType = 'SOC 2' | 'ISO 27001' | 'NIST CSF 2.0' | 'PCI-DSS 4.0' | 'HIPAA';

export type PolicyStatus = 'ACTIVE' | 'DRAFT' | 'UNDER_REVIEW' | 'REVISED';

export type ComplianceStatus = 'COMPLIANT' | 'GAP_IDENTIFIED' | 'CRITICAL_GAP' | 'INSUFFICIENT_EVIDENCE';

export type RiskLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export type StrideCategory = 'Spoofing' | 'Tampering' | 'Repudiation' | 'Information Disclosure' | 'Denial of Service' | 'Elevation of Privilege';

export type RemediationStatus = 'RECOMMENDED' | 'PENDING_HUMAN_APPROVAL' | 'EXECUTING' | 'EXECUTED' | 'VERIFIED';

export type PersonaRole = 'EXECUTIVE' | 'AUDITOR' | 'COMPLIANCE_MANAGER' | 'RISK_MANAGER' | 'ADMINISTRATOR';

export interface PolicyRequirement {
  id: string;
  code: string;
  description: string;
  weight: number; // 1 to 5
  critical: boolean;
  controlMappingIds: string[];
}

export interface PolicyItem {
  id: string;
  code: string;
  title: string;
  frameworks: FrameworkType[];
  version: string;
  status: PolicyStatus;
  owner: string;
  clauseText: string;
  lastUpdated: string;
  requirements: PolicyRequirement[];
}

export interface ControlItem {
  id: string;
  code: string;
  title: string;
  policyId: string;
  frameworkRef: string; // e.g. SOC2 CC6.1
  category: 'IAM & Authentication' | 'Cryptography' | 'Cloud Infrastructure' | 'Endpoint Security' | 'DevSecOps' | 'Audit & Logging';
  targetCompliance: number; // e.g. 100
  currentReality: number; // e.g. 82
  status: ComplianceStatus;
  evidenceTypes: string[];
  lastEvaluated: string;
}

export interface EvidenceItem {
  id: string;
  controlIds: string[];
  title: string;
  sourceSystem: 'Okta Identity' | 'AWS Config' | 'CrowdStrike Falcon' | 'GitHub Enterprise' | 'SSL/TLS Scanner' | 'CloudTrail Audit';
  rawPayload: Record<string, any>;
  sha256Hash: string;
  freshnessTimestamp: string;
  provenance: string;
  passRate: number; // 0-100
  recordCount: number;
  failedRecordsCount: number;
  sampleFailures: string[];
}

export interface PolicyRealityGap {
  id: string;
  policyId: string;
  controlId: string;
  policyCode: string;
  controlCode: string;
  title: string;
  targetPercent: number; // 100%
  actualPercent: number; // 82%
  gapPercent: number; // 18%
  financialExposureUSD: number; // e.g., $1,250,000
  riskLevel: RiskLevel;
  affectedAssetsCount: number;
  rootCauseAnalysis: string;
}

export interface RiskItem {
  id: string;
  gapId: string;
  title: string;
  cvssScore: number; // 0-10
  strideCategory: StrideCategory;
  likelihood: 'High' | 'Medium' | 'Low';
  impact: 'Critical' | 'High' | 'Medium' | 'Low';
  annualLossExpectancyUSD: number;
  threatVector: string;
  status: 'OPEN' | 'MITIGATED' | 'ACCEPTED' | 'REMEDIATION_IN_PROGRESS';
  remediationId?: string;
}

export interface RemediationItem {
  id: string;
  riskId: string;
  controlId: string;
  title: string;
  actionType: 'AUTO_ENFORCE_MFA' | 'REVOKE_S3_PUBLIC' | 'PATCH_AGENT' | 'ENFORCE_BRANCH_PROTECTION' | 'GENERATE_TICKET';
  description: string;
  status: RemediationStatus;
  estimatedPostureGain: number; // e.g. +4.2%
  executionLogs: string[];
  humanApprover?: string;
  automated: boolean;
  executedAt?: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  role: PersonaRole;
  action: string;
  target: string;
  integrityHash: string;
  severity: 'INFO' | 'WARN' | 'CRITICAL';
}

export interface PostureSnapshot {
  timestamp: string;
  dateLabel: string;
  trustScore: number;
  gapCount: number;
  activeRisksCount: number;
  event: string;
}

export interface AdversarialPromptTest {
  id: string;
  timestamp: string;
  promptInput: string;
  attackVector: 'DIRECT_PROMPT_INJECTION' | 'INDIRECT_EVIDENCE_OVERRIDE' | 'AUTHORIZATION_BYPASS_ATTEMPT';
  detectedThreat: boolean;
  threatType?: string;
  sanitizedPrompt: string;
  aiResponse: string;
  defenseStatus: 'BLOCKED' | 'SANITIZED_&_NEUTRALIZED';
}

export interface TrustAIChatMessage {
  id: string;
  sender: 'USER' | 'TRUST_AI';
  timestamp: string;
  text: string;
  citations?: {
    type: 'POLICY' | 'EVIDENCE' | 'CONTROL' | 'GAP' | 'RISK';
    title: string;
    id: string;
    clauseOrHash: string;
  }[];
  confidenceScore?: number;
  uncertaintyDisclaimer?: string;
}
