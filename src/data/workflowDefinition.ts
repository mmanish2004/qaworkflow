import { WorkflowStep } from '../types/qa';

export const qaWorkflowSteps = [
  {
    id: 1,
    name: "Read User Story",
    description: "Upload and analyze the requirement/user story file",
    status: "not-started" as const,
    approved: false,
  },
  {
    id: 2,
    name: "Create Test Plan",
    description: "Create comprehensive test scenarios and coverage matrix",
    status: "not-started" as const,
    approved: false,
  },
  {
    id: 3,
    name: "Exploratory Testing",
    description: "Execute manual exploratory testing and document findings",
    status: "not-started" as const,
    approved: false,
  },
  {
    id: 4,
    name: "Generate Automation",
    description: "Generate Playwright TypeScript test scripts",
    status: "not-started" as const,
    approved: false,
  },
  {
    id: 5,
    name: "Execute & Heal",
    description: "Execute tests and diagnose/heal failures",
    status: "not-started" as const,
    approved: false,
  },
  {
    id: 6,
    name: "Create Test Report",
    description: "Generate comprehensive QA test report",
    status: "not-started" as const,
    approved: false,
  },
] as const;

export const failureCategories = {
  A: {
    label: "Locator Drift",
    description: "Element exists but selector/name/role changed",
    action: "Fix locator",
  },
  B: {
    label: "UI Restructure",
    description: "Element moved or restructured",
    action: "Update steps",
  },
  C: {
    label: "Copy Change",
    description: "Text content on screen changed",
    action: "Update assertion after verification",
  },
  D: {
    label: "Real Regression",
    description: "Feature is broken",
    action: "Report bug - do NOT modify test",
  },
  E: {
    label: "Environment Issue",
    description: "App down or seed data broken",
    action: "Report issue - do NOT modify test",
  },
  F: {
    label: "Flakiness",
    description: "Race condition or timing issue",
    action: "Add state-based synchronization",
  },
};

export const qaGuardrails = {
  userStory: [
    "Do not print or log raw secret values from testData/env.json",
    "Reference file/field name instead of exposing credentials",
    "Flag if any AC is ambiguous, untestable, or missing expected results",
    "Confirm application URL is reachable/valid",
    "Verify every acceptance criterion is captured (AC1, AC2, AC3...)",
  ],
  testPlan: [
    "Every AC must map to at least one test scenario",
    "All scenarios must have expected results, test data, and step-by-step instructions",
    "No real credentials embedded in test plans",
    "Include negative/edge-case scenarios, not just happy paths",
    "Do not overwrite existing plans without human confirmation",
  ],
  exploratoryTesting: [
    "Every scenario must have a recorded result (Passed/Failed/Blocked)",
    "Do not silently skip or 'assume pass' on unverified scenarios",
    "Capture screenshots for every failed or unexpected state",
    "Never enter production data outside of testData/env.json",
    "Flag discovered defects immediately",
  ],
  automation: [
    "Use TypeScript (.spec.ts), not JavaScript",
    "Use stable selectors: IDs, data-* attributes, ARIA roles",
    "Use proper wait strategies, not arbitrary waitForTimeout",
    "Follow Playwright best practices",
    "No inline test data - load from files",
    "Store locators in page objects",
  ],
  healing: [
    "Never modify test data to make test pass",
    "Never delete a test or comment out assertions",
    "Never add try/catch to swallow assertion failures",
    "Never silently skip failed tests",
    "Never weaken assertions just to obtain a pass",
    "Change as few lines as possible",
    "Run tests twice - both runs must pass",
  ],
  reporting: [
    "Include manual and automated results",
    "Reference all screenshots and evidence",
    "List all discovered defects with severity",
    "Provide AC coverage mapping",
    "Include healing activities and results",
    "Final status must be justified by evidence",
  ],
};

export const demoWorkflowData = {
  userStory: {
    fileName: "SCRUM-101-ecommerce-checkout.md",
    content: "# User Story: SCRUM-101 - E-commerce Checkout Process\n\n## Story Title\nAs a customer, I want to complete my purchase through a checkout process so that I can order products online.",
    title: "E-commerce Checkout Process",
    description: "Implement a complete checkout flow that allows customers to review their cart, enter shipping information, select payment method, and confirm their order.",
    applicationUrl: "https://www.saucedemo.com",
    summary: "Complete checkout workflow with cart review, shipping info entry, order overview, and confirmation.",
    acceptanceCriteria: [
      {
        id: "AC1",
        title: "Cart Review",
        description: "Display all items with details, prices, quantities, and total calculation",
      },
      {
        id: "AC2",
        title: "Checkout Information Entry",
        description: "Form validation for First Name, Last Name, Zip/Postal Code (all mandatory)",
      },
      {
        id: "AC3",
        title: "Order Overview",
        description: "Summary display with items, payment, shipping, totals, and Cancel/Finish options",
      },
      {
        id: "AC4",
        title: "Order Completion",
        description: "Success message and return to home button",
      },
      {
        id: "AC5",
        title: "Error Handling",
        description: "Validation messages for invalid or incomplete data",
      },
    ],
    testCredentialsRef: "testData/env.json",
  },
  testPlan: {
    id: "tp-001",
    title: "E-commerce Checkout Test Plan",
    description: "Comprehensive test scenarios covering all 5 acceptance criteria",
    totalScenarios: 15,
    scenarios: [
      {
        id: "TC001",
        name: "View cart with valid items",
        type: "positive" as const,
        priority: "high" as const,
        acceptanceCriteria: ["AC1"],
        expectedResult: "All items displayed with prices and totals",
        steps: ["Navigate to cart", "Verify item list", "Verify pricing"],
      },
      {
        id: "TC002",
        name: "Enter valid checkout information",
        type: "positive" as const,
        priority: "high" as const,
        acceptanceCriteria: ["AC2"],
        expectedResult: "Proceed to checkout overview",
        steps: ["Fill First Name", "Fill Last Name", "Fill Zip Code", "Click Continue"],
      },
      {
        id: "TC003",
        name: "Submit with missing First Name",
        type: "negative" as const,
        priority: "high" as const,
        acceptanceCriteria: ["AC5"],
        expectedResult: "Error message displayed",
        steps: ["Leave First Name empty", "Click Continue"],
      },
      {
        id: "TC004",
        name: "View order overview",
        type: "positive" as const,
        priority: "high" as const,
        acceptanceCriteria: ["AC3"],
        expectedResult: "Summary with items, totals, payment info",
        steps: ["Proceed from checkout info", "Verify summary"],
      },
      {
        id: "TC005",
        name: "Complete order successfully",
        type: "positive" as const,
        priority: "high" as const,
        acceptanceCriteria: ["AC4"],
        expectedResult: "Order confirmation with success message",
        steps: ["Click Finish button", "Verify confirmation page"],
      },
    ],
    coverageMatrix: [
      { acId: "AC1", acTitle: "Cart Review", coverage: 100, scenarioCount: 1, isCovered: true },
      { acId: "AC2", acTitle: "Checkout Information Entry", coverage: 100, scenarioCount: 2, isCovered: true },
      { acId: "AC3", acTitle: "Order Overview", coverage: 100, scenarioCount: 1, isCovered: true },
      { acId: "AC4", acTitle: "Order Completion", coverage: 100, scenarioCount: 1, isCovered: true },
      { acId: "AC5", acTitle: "Error Handling", coverage: 100, scenarioCount: 1, isCovered: true },
    ],
  },
};

export const HealingPrinciples = {
  disallowedChanges: [
    "Modifying test data to make a test pass",
    "Deleting a test",
    "Commenting out failing assertions",
    "Adding try/catch to swallow assertion failures",
    "Silently skipping a failed test",
    "Weakening assertions just to obtain a pass",
  ],
  diagnosticSteps: [
    "Classify the failure (A-F categories)",
    "Reproduce in a live browser",
    "Check for real failures before assuming drift",
    "Apply the fix (only for A, B, C, F)",
    "Verify by running the test twice",
  ],
};
