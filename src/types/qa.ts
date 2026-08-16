// Workflow Status Types
export type WorkflowStatus = 
  | "not-started" 
  | "in-progress" 
  | "waiting-for-approval" 
  | "completed" 
  | "blocked";

export type FinalStatus = "PASS" | "PASS_WITH_RISKS" | "FAIL" | "BLOCKED" | null;

// User Story Types
export interface UserStory {
  fileName: string;
  content: string;
  title?: string;
  description?: string;
  applicationUrl?: string;
  summary?: string;
  acceptanceCriteria: AcceptanceCriterion[];
  testCredentialsRef?: string;
  businessRules?: string[];
  technicalNotes?: string[];
}

export interface AcceptanceCriterion {
  id: string;
  title: string;
  description: string;
  givenWhen?: string;
  thenExpected?: string;
}

// Test Plan Types
export interface TestPlan {
  id: string;
  title: string;
  description: string;
  totalScenarios: number;
  scenarios: TestScenario[];
  coverageMatrix: CoverageEntry[];
}

export interface TestScenario {
  id: string;
  name: string;
  type: "positive" | "negative" | "edge-case" | "boundary";
  priority: "high" | "medium" | "low";
  acceptanceCriteria: string[];
  expectedResult: string;
  testData?: Record<string, unknown>;
  steps: string[];
}

export interface CoverageEntry {
  acId: string;
  acTitle: string;
  coverage: number;
  scenarioCount: number;
  isCovered: boolean;
}

// Exploratory Testing Types
export interface ExploratoryTest {
  scenarioId: string;
  scenarioName: string;
  status: "not-executed" | "passed" | "failed" | "blocked";
  actualResult?: string;
  observations?: string;
  bugs?: BugReport[];
  evidence?: Evidence[];
}

export interface Evidence {
  type: "screenshot" | "video" | "note";
  url?: string;
  description?: string;
  timestamp?: string;
}

export interface BugReport {
  id: string;
  title: string;
  description: string;
  severity: "critical" | "high" | "medium" | "low";
  stepsToReproduce: string[];
  expectedBehavior: string;
  actualBehavior: string;
  evidence?: Evidence[];
}

// Automation Types
export interface AutomationTest {
  id: string;
  name: string;
  language: "typescript" | "javascript";
  framework: "playwright";
  filePath: string;
  content: string;
  linkedScenarios: string[];
}

export interface TestExecutionResult {
  testId: string;
  testName: string;
  status: "passed" | "failed" | "blocked" | "skipped";
  duration?: number;
  error?: string;
  errorType?: "locator-drift" | "ui-restructure" | "copy-change" | "regression" | "environment" | "flakiness";
}

// Healing Types
export type FailureCategory = "A" | "B" | "C" | "D" | "E" | "F";

export interface HealingReport {
  testId: string;
  testName: string;
  failureClassification: FailureCategory;
  failureDescription: string;
  rootCause: string;
  evidence: {
    domSnapshot?: string;
    consoleErrors?: boolean;
    networkErrors?: boolean;
  };
  fixApplied: string;
  intentPreservation: {
    originalAssertion: string;
    newAssertion: string;
    assertionIntentChanged: boolean;
    assertionSoftened: boolean;
    testSkipped: boolean;
    timeoutIncreased: boolean;
  };
  verificationResults: {
    run1: "pass" | "fail";
    run2: "pass" | "fail";
  };
  filesModified: Array<{ path: string; change: string }>;
  recommendation: "ready-to-merge" | "needs-review" | "do-not-merge";
}

// Test Report Types
export interface TestReport {
  executiveSummary: {
    totalPlanned: number;
    totalExecuted: number;
    passed: number;
    failed: number;
    blocked: number;
  };
  manualTestingResults: {
    totalTests: number;
    passed: number;
    failed: number;
    blocked: number;
    observations: string[];
    evidence: Evidence[];
  };
  automatedTestingResults: {
    totalTests: number;
    initialPass: number;
    initialFail: number;
    initialBlocked: number;
    healingActivities: string[];
    finalPass: number;
    finalFail: number;
    finalBlocked: number;
    suiteResults: TestSuiteResult[];
  };
  defects: BugReport[];
  acceptanceCriteriaCoverage: {
    criteria: string;
    manual: boolean;
    automated: boolean;
    status: "covered" | "partial" | "uncovered";
  }[];
  overallQAStatus: FinalStatus;
  recommendations: string[];
  generatedAt: string;
}

export interface TestSuiteResult {
  suiteName: string;
  totalTests: number;
  passed: number;
  failed: number;
  blocked: number;
}

// Workflow Step Types
export interface WorkflowStep {
  id: number;
  name: string;
  description: string;
  status: WorkflowStatus;
  output?: unknown;
  approved: boolean;
  feedback?: string;
  timestamp?: string;
}

// Main Workflow State
export interface QAWorkflow {
  id: string;
  userStory?: UserStory;
  testPlan?: TestPlan;
  exploratoryResults?: ExploratoryTest[];
  automationTests?: AutomationTest[];
  executionResults?: TestExecutionResult[];
  healingReports?: HealingReport[];
  testReport?: TestReport;
  steps: WorkflowStep[];
  currentStep: number;
  finalStatus: FinalStatus;
  createdAt: string;
  updatedAt: string;
  demoMode: boolean;
}

// UI Component Props Types
export interface ApprovalPanelProps {
  onApprove: () => void;
  onReject: () => void;
  onRequestChanges?: () => void;
  isLoading?: boolean;
}

export interface StatusBadgeProps {
  status: WorkflowStatus;
  size?: "sm" | "md" | "lg";
}
