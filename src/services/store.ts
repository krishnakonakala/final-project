import {
  PolicyItem,
  ControlItem,
  EvidenceItem,
  PolicyRealityGap,
  RiskItem,
  RemediationItem,
  AuditLogEntry,
  PostureSnapshot,
  AdversarialPromptTest,
  TrustAIChatMessage,
  PersonaRole
} from '../types';
import {
  INITIAL_POLICIES,
  INITIAL_CONTROLS,
  INITIAL_EVIDENCE,
  INITIAL_GAPS,
  INITIAL_RISKS,
  INITIAL_REMEDIATIONS,
  INITIAL_AUDIT_LOGS,
  INITIAL_POSTURE_TIMELINE,
  INITIAL_ADVERSARIAL_TESTS
} from '../data/novaBankDataset';

export interface AppState {
  policies: PolicyItem[];
  controls: ControlItem[];
  evidence: EvidenceItem[];
  gaps: PolicyRealityGap[];
  risks: RiskItem[];
  remediations: RemediationItem[];
  auditLogs: AuditLogEntry[];
  postureTimeline: PostureSnapshot[];
  adversarialTests: AdversarialPromptTest[];
  currentPersona: PersonaRole;
  trustMessages: TrustAIChatMessage[];
  demoRunning: boolean;
  demoStep: number; // 0 to 6 during hero demo
}

// In-memory global state singleton
let state: AppState = {
  policies: [...INITIAL_POLICIES],
  controls: [...INITIAL_CONTROLS],
  evidence: [...INITIAL_EVIDENCE],
  gaps: [...INITIAL_GAPS],
  risks: [...INITIAL_RISKS],
  remediations: [...INITIAL_REMEDIATIONS],
  auditLogs: [...INITIAL_AUDIT_LOGS],
  postureTimeline: [...INITIAL_POSTURE_TIMELINE],
  adversarialTests: [...INITIAL_ADVERSARIAL_TESTS],
  currentPersona: 'EXECUTIVE',
  trustMessages: [
    {
      id: 'msg-init-1',
      sender: 'TRUST_AI',
      timestamp: new Date().toISOString(),
      text: 'Greetings. I am TrustAI, NovaBank’s Continuous Compliance Copilot. I analyze real-time evidence telemetry against active policies, calculate Policy-Reality Gaps, and guide risk remediation with strict source grounding. How can I assist your posture review today?',
      citations: [
        { type: 'POLICY', title: 'POL-IAM-01 (MFA Enforcement)', id: 'pol-001', clauseOrHash: 'Section 4.2' },
        { type: 'EVIDENCE', title: 'Okta MFA Enrollment Audit', id: 'ev-okta-20260808', clauseOrHash: 'e3b0c44...b855' }
      ],
      confidenceScore: 98.4
    }
  ],
  demoRunning: false,
  demoStep: 0
};

type Listener = () => void;
const listeners: Set<Listener> = new Set();

export const store = {
  getState(): AppState {
    return state;
  },

  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },

  notify() {
    listeners.forEach((l) => l());
  },

  setPersona(role: PersonaRole) {
    state.currentPersona = role;
    this.addAuditLog('PERSONA_SWITCHED', `Switched active role perspective to ${role}`, 'INFO');
    this.notify();
  },

  calculateTrustScore(): number {
    if (state.controls.length === 0) return 100;
    const total = state.controls.reduce((acc, c) => acc + c.currentReality, 0);
    return Number((total / state.controls.length).toFixed(1));
  },

  addAuditLog(action: string, target: string, severity: 'INFO' | 'WARN' | 'CRITICAL') {
    const newLog: AuditLogEntry = {
      id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString(),
      actor: `${state.currentPersona} User`,
      role: state.currentPersona,
      action,
      target,
      integrityHash: `sha256-${Math.random().toString(36).substring(2, 10)}${Math.random().toString(36).substring(2, 10)}`,
      severity
    };
    state.auditLogs = [newLog, ...state.auditLogs];
    this.notify();
  },

  executeRemediation(remediationId: string) {
    const remIndex = state.remediations.findIndex((r) => r.id === remediationId);
    if (remIndex === -1) return;

    const rem = state.remediations[remIndex];
    const executedAt = new Date().toISOString();

    // Mark remediation as executed
    state.remediations[remIndex] = {
      ...rem,
      status: 'EXECUTED',
      executedAt,
      executionLogs: [
        ...rem.executionLogs,
        `${executedAt} - Action executed via server-side secure boundary (${rem.actionType})`,
        `${executedAt} - Triggering real-time evidence re-evaluation & gap resolution.`
      ]
    };

    // Update related control & gap
    const control = state.controls.find((c) => c.id === rem.controlId);
    if (control) {
      control.currentReality = 100;
      control.status = 'COMPLIANT';
      control.lastEvaluated = executedAt;
    }

    // Resolve gap
    const gapIndex = state.gaps.findIndex((g) => g.controlId === rem.controlId);
    if (gapIndex !== -1) {
      const gap = state.gaps[gapIndex];
      state.gaps[gapIndex] = {
        ...gap,
        actualPercent: 100,
        gapPercent: 0,
        financialExposureUSD: 0,
        riskLevel: 'LOW',
        affectedAssetsCount: 0
      };
    }

    // Resolve associated risk
    const riskIndex = state.risks.findIndex((r) => r.id === rem.riskId);
    if (riskIndex !== -1) {
      state.risks[riskIndex] = {
        ...state.risks[riskIndex],
        status: 'MITIGATED',
        annualLossExpectancyUSD: 0
      };
    }

    // Add updated snapshot to posture timeline
    const updatedTrustScore = this.calculateTrustScore();
    state.postureTimeline = [
      ...state.postureTimeline,
      {
        timestamp: executedAt,
        dateLabel: 'Just Now',
        trustScore: updatedTrustScore,
        gapCount: state.gaps.filter((g) => g.gapPercent > 0).length,
        activeRisksCount: state.risks.filter((r) => r.status === 'OPEN').length,
        event: `Executed Remediation: ${rem.title}`
      }
    ];

    this.addAuditLog('REMEDIATION_EXECUTED', `Remediation ${rem.title} completed. Control ${control?.code} restored to 100% compliance.`, 'CRITICAL');
    this.notify();
  },

  addEvidence(newEv: EvidenceItem) {
    state.evidence = [newEv, ...state.evidence];
    this.addAuditLog('EVIDENCE_UPLOADED', `Uploaded evidence file: ${newEv.title} (SHA256: ${newEv.sha256Hash.substring(0, 10)}...)`, 'INFO');
    this.notify();
  },

  addPolicy(newPol: PolicyItem) {
    state.policies = [newPol, ...state.policies];
    this.addAuditLog('POLICY_INGESTED', `Uploaded & Extracted Policy: ${newPol.code} - ${newPol.title}`, 'INFO');
    this.notify();
  },

  addTrustMessage(msg: TrustAIChatMessage) {
    state.trustMessages = [...state.trustMessages, msg];
    this.notify();
  },

  addAdversarialTest(test: AdversarialPromptTest) {
    state.adversarialTests = [test, ...state.adversarialTests];
    this.addAuditLog('ADVERSARIAL_TEST_EXECUTED', `Tested prompt injection string (${test.attackVector}) - Status: ${test.defenseStatus}`, test.detectedThreat ? 'WARN' : 'INFO');
    this.notify();
  },

  resetDemo() {
    state = {
      policies: JSON.parse(JSON.stringify(INITIAL_POLICIES)),
      controls: JSON.parse(JSON.stringify(INITIAL_CONTROLS)),
      evidence: JSON.parse(JSON.stringify(INITIAL_EVIDENCE)),
      gaps: JSON.parse(JSON.stringify(INITIAL_GAPS)),
      risks: JSON.parse(JSON.stringify(INITIAL_RISKS)),
      remediations: JSON.parse(JSON.stringify(INITIAL_REMEDIATIONS)),
      auditLogs: JSON.parse(JSON.stringify(INITIAL_AUDIT_LOGS)),
      postureTimeline: JSON.parse(JSON.stringify(INITIAL_POSTURE_TIMELINE)),
      adversarialTests: JSON.parse(JSON.stringify(INITIAL_ADVERSARIAL_TESTS)),
      currentPersona: 'EXECUTIVE',
      trustMessages: [
        {
          id: 'msg-reset-1',
          sender: 'TRUST_AI',
          timestamp: new Date().toISOString(),
          text: 'Demo environment reset to initial NovaBank state. All evidence hashes, gap formulas, and policies are restored.',
          confidenceScore: 100
        }
      ],
      demoRunning: false,
      demoStep: 0
    };
    this.addAuditLog('DEMO_RESET', 'System state reset to NovaBank baseline', 'WARN');
    this.notify();
  },

  runHeroDemoSequence(onStep?: (step: number) => void) {
    this.resetDemo();
    state.demoRunning = true;
    state.demoStep = 1;
    this.notify();
    if (onStep) onStep(1);

    // Step 1 -> Step 2 after 1.5s
    setTimeout(() => {
      state.demoStep = 2; // Evidence Ingestion highlight
      this.notify();
      if (onStep) onStep(2);
    }, 1500);

    // Step 2 -> Step 3 after 3s
    setTimeout(() => {
      state.demoStep = 3; // Gap & Risk Engine highlight
      this.notify();
      if (onStep) onStep(3);
    }, 3500);

    // Step 3 -> Step 4 after 5s
    setTimeout(() => {
      state.demoStep = 4; // TrustAI Explanation highlight
      this.addTrustMessage({
        id: `hero-msg-${Date.now()}`,
        sender: 'TRUST_AI',
        timestamp: new Date().toISOString(),
        text: 'Hero Scenario Alert: POL-IAM-01 mandates 100% Phishing-Resistant MFA. Recent Okta evidence (SHA256: e3b0c442...) reveals 820/1000 users enrolled. This causes an 18% Policy-Reality Gap, exposing NovaBank to $1.25M ALE in Account Takeover risk.',
        citations: [
          { type: 'POLICY', title: 'POL-IAM-01 Clause 4.2', id: 'pol-001', clauseOrHash: 'Section 4.2' },
          { type: 'EVIDENCE', title: 'Okta Telemetry Dump', id: 'ev-okta-20260808', clauseOrHash: 'e3b0c44...b855' },
          { type: 'GAP', title: '18% Workforce MFA Gap', id: 'gap-iam-001', clauseOrHash: 'GAP-18%' }
        ],
        confidenceScore: 99.1
      });
      this.notify();
      if (onStep) onStep(4);
    }, 5500);

    // Step 4 -> Step 5 (Auto Remediation Execution) after 7.5s
    setTimeout(() => {
      state.demoStep = 5; // Executing Remediation
      this.executeRemediation('rem-iam-001');
      this.notify();
      if (onStep) onStep(5);
    }, 7500);

    // Step 5 -> Complete after 9.5s
    setTimeout(() => {
      state.demoStep = 6; // Complete
      state.demoRunning = false;
      this.notify();
      if (onStep) onStep(6);
    }, 9500);
  }
};
