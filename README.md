# QA Workflow Dashboard
**A Lightweight React + TypeScript Application for End-to-End QA Automation & Testing**

## Overview

The QA Workflow Dashboard is a modern, professional web application designed to guide QA engineers through a complete end-to-end testing workflow. It implements the comprehensive QA methodology defined in `end-to-end-qa-workflow-typescript.md`, providing a human-in-the-loop experience with mandatory approval checkpoints at each workflow stage.

### Key Features

✅ **Complete Workflow Implementation** - All 6 QA workflow stages  
✅ **Human-in-the-Loop** - Explicit approval required at every step  
✅ **User Story Analysis** - Upload and analyze requirement documents  
✅ **Test Planning** - Generate comprehensive test scenarios with AC coverage  
✅ **Exploratory Testing** - Record manual test execution with evidence  
✅ **Test Automation** - Generate Playwright TypeScript test scripts  
✅ **Test Healing** - Diagnose and heal test failures with safety guardrails  
✅ **Final Reporting** - Comprehensive QA test reports with recommendations  
✅ **Demo Mode** - Complete workflow demonstration with mock data  
✅ **Security** - No credentials exposed; references only  

## Technology Stack

- **React 18.3** - UI framework
- **TypeScript 5.3** - Type safety
- **Vite 5.0** - Modern build tool
- **CSS3** - Styling (no external CSS libraries)
- **Modern Web APIs** - Drag & drop file handling, local state management

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.tsx           # Application header
│   │   └── Sidebar.tsx          # Workflow step navigation
│   ├── workflow/
│   │   ├── StatusBadge.tsx      # Status indicator component
│   │   └── ApprovalPanel.tsx    # Human review checkpoint
│   ├── user-story/
│   │   ├── FileUploader.tsx     # File upload with drag-drop
│   │   ├── StorySummary.tsx     # User story details display
│   │   └── AcceptanceCriteria.tsx # AC visualization
│   ├── test-plan/
│   │   └── TestPlan.tsx         # Test plan with AC coverage
│   ├── exploratory/
│   │   └── ExploratoryTesting.tsx # Manual testing execution
│   ├── automation/
│   │   ├── ExecutionDashboard.tsx # Test execution results
│   │   └── HealingReport.tsx      # Test healing diagnostic
│   └── report/
│       └── TestReport.tsx        # Final QA report
├── hooks/
│   └── useQAWorkflow.ts         # Workflow state management
├── services/
│   └── qaWorkflowService.ts     # Mock QA service layer
├── data/
│   └── workflowDefinition.ts    # Workflow configuration & constants
├── types/
│   └── qa.ts                    # TypeScript type definitions
├── styles/
│   ├── index.css                # Global styles
│   ├── layout.css               # Layout & header/sidebar
│   └── components.css           # Component-specific styles
├── App.tsx                      # Main application component
└── main.tsx                     # React entry point
```

## The 6-Step QA Workflow

### Step 1: Read & Analyze User Story
- Upload requirement or user story file (Markdown, text)
- System analyzes and displays:
  - Story title and description
  - Application URL
  - Test credentials reference (secured)
  - All acceptance criteria
- Human approval required before proceeding

### Step 2: Create Comprehensive Test Plan
- Automatic generation of test scenarios
- Acceptance criteria coverage matrix
- Scenario types: positive, negative, edge cases, boundary cases
- Human approval required before proceeding

### Step 3: Perform Exploratory Testing
- Manual test execution interface
- Record results: Passed, Failed, Blocked
- Capture observations and evidence
- Bug discovery and documentation
- Human approval required before proceeding

### Step 4: Generate Playwright Automation
- Automatic TypeScript test script generation
- Follows Playwright best practices
- Organized under `tests/Architect/` structure
- Uses `.spec.ts` file naming convention
- Human approval required before proceeding

### Step 5: Execute & Heal Automation Tests
- Run all generated automation scripts
- Display execution results and statistics
- Diagnosis of failures using 6-category classification:
  - **A:** Locator Drift
  - **B:** UI Restructure
  - **C:** Copy/Text Change
  - **D:** Real Regression
  - **E:** Environment Issue
  - **F:** Flakiness
- Safety guardrails prevent unsafe test modifications
- Require double-pass verification for healing
- Human approval required before proceeding

### Step 6: Create Final QA Test Report
- Executive summary with pass/fail counts
- Manual testing results
- Automated testing results with initial and post-healing states
- Defect log with severity
- Acceptance criteria coverage matrix
- QA recommendation and release readiness assessment
- Final human sign-off required

## Getting Started

### Prerequisites

- Node.js 16.x or higher
- npm or yarn
- Modern web browser

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/mmanish2004/Hackathon.git
   cd Hackathon
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

   The application will open automatically in your browser at `http://localhost:5173`

### Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Type checking
npm run lint

# Preview production build
npm run preview
```

## Usage Guide

### Starting a New Workflow

1. **Open the application** - The QA Workflow Dashboard loads with Step 1 active
2. **Load Demo Data (Optional)** - Click "Load Demo Data" to see a complete example workflow
3. **Upload User Story** - Drag and drop or select a Markdown/text user story file

### Working Through Steps

Each step follows a structured process:

1. **Execute the step** - Perform the required activities (upload, plan, test, etc.)
2. **Review output** - System displays generated artifacts and analysis
3. **Approval checkpoint** - Three options:
   - **✓ Approve & Continue** - Move to next step
   - **📝 Request Changes** - Provide feedback; step remains active
   - **⛔ Block Workflow** - Escalate issues; mark step as blocked

### Demo Mode

The "Load Demo Data" button populates the workflow with example data:
- Sample user story (E-commerce Checkout)
- Generated test plan
- Exploratory test results
- Automation test results
- Healing reports
- Final report

**Perfect for understanding the complete workflow without manual entry.**

## Security Considerations

### Credentials Handling

⚠️ **CRITICAL**: This application **never displays or exposes** raw credentials, passwords, or secrets.

- Credentials are referenced by file path only: `testData/env.json`
- No passwords displayed in reports
- No credentials in generated test scripts
- No secrets in test plans or documentation

If your user story contains hardcoded credentials, they should be:
1. Replaced with `testData/env.json` reference
2. Stored securely in actual `.env` files
3. Accessed via environment variables at runtime

## Integration with Backend/AI Services

The application is structured for easy integration with real services:

### Current Implementation
- **MockQAWorkflowService** - Mock implementations for all QA operations
- Demo data for workflow demonstration
- No external API calls

### Adding Real Integration

Replace `MockQAWorkflowService` with real implementations:

```typescript
// services/qaWorkflowService.ts
export class RealQAWorkflowService implements IQAWorkflowService {
  async analyzeUserStory(content: string): Promise<UserStory> {
    // Call your AI/LLM API
    const response = await fetch('/api/analyze-story', {
      method: 'POST',
      body: JSON.stringify({ content })
    });
    return response.json();
  }
  
  // Implement other methods...
}
```

Update in `useQAWorkflow.ts`:
```typescript
const service = new RealQAWorkflowService();  // Instead of MockQAWorkflowService
```

## Workflow State Management

The application uses React hooks for state management:

- **useQAWorkflow()** - Main workflow state management
- **useReducer** - Centralized workflow state
- **useState** - Component-level state (exploratory results, UI state)

No Redux or external state management libraries needed.

### Workflow State Structure

```typescript
interface QAWorkflow {
  id: string;                           // Unique workflow ID
  userStory?: UserStory;               // Step 1 output
  testPlan?: TestPlan;                 // Step 2 output
  exploratoryResults?: ExploratoryTest[]; // Step 3 output
  automationTests?: AutomationTest[];   // Step 4 output
  executionResults?: TestExecutionResult[]; // Step 5 initial
  healingReports?: HealingReport[];    // Step 5 healing
  testReport?: TestReport;              // Step 6 output
  steps: WorkflowStep[];               // All 6 steps with status
  currentStep: number;                 // Active step (1-6)
  finalStatus: FinalStatus;            // Overall QA status
  demoMode: boolean;                   // Whether using demo data
}
```

## QA Guardrails & Best Practices

The application enforces QA best practices throughout:

### User Story Analysis
- ✓ Every AC must be captured and traceable
- ✓ Application URL verification required
- ✓ Credentials stored securely

### Test Planning
- ✓ Every AC must map to at least one test scenario
- ✓ Coverage matrix with visual indicators
- ✓ Warnings for uncovered criteria

### Exploratory Testing
- ✓ Cannot silently mark scenarios as passed
- ✓ Failures require evidence (screenshots)
- ✓ Observations and bugs tracked

### Automation
- ✓ TypeScript only (`.spec.ts` files)
- ✓ Uses Playwright best practices
- ✓ Stable selectors (IDs, data-*, ARIA)

### Test Healing
- ✓ Disallows modifying test data
- ✓ Disallows commenting out assertions
- ✓ Disallows weakening tests
- ✓ Requires double-pass verification
- ✓ Honest diagnostics: "When in doubt, report, don't ship"

### Final Reporting
- ✓ Evidence-based QA status
- ✓ AC coverage mapping required
- ✓ Cannot mark as PASS if defects exist
- ✓ Recommendations guided by findings

## Customization

### Styling

Global styles are in `src/styles/`:
- **index.css** - CSS custom properties (variables) and base styles
- **layout.css** - Header, sidebar, layout
- **components.css** - Component-specific styles

Change colors via CSS variables:
```css
:root {
  --primary-color: #3b82f6;      /* Blue */
  --success-color: #10b981;      /* Green */
  --danger-color: #ef4444;       /* Red */
  --warning-color: #f59e0b;      /* Amber */
  /* ... more variables ... */
}
```

### Workflow Steps

Workflow steps are defined in `src/data/workflowDefinition.ts`:

```typescript
export const qaWorkflowSteps = [
  {
    id: 1,
    name: "Read User Story",
    description: "Upload and analyze the requirement...",
    // ...
  },
  // ... more steps ...
];
```

Modify step names, descriptions, or add new steps here.

## Troubleshooting

### Application Won't Start
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### TypeScript Errors
```bash
# Check for type errors
npm run lint

# Rebuild
npm run build
```

### File Upload Issues
- Ensure file is Markdown (.md) or text (.txt)
- Check browser console for errors
- Supported formats: `.md`, `.txt` (easily extensible to `.pdf`, `.docx`)

### Port Already in Use
Vite uses port 5173 by default. To use a different port:
```bash
npm run dev -- --port 3000
```

## File Format Examples

### User Story File Format

```markdown
# User Story: SCRUM-101 - E-commerce Checkout Process

## Story Title
As a customer, I want to complete my purchase...

## Story Description
Implement a complete checkout flow...

## Application URL
https://www.saucedemo.com

## Test Credentials
- Username: standard_user
- Password: secret_sauce (stored in testData/env.json)

## Acceptance Criteria

### AC1: Cart Review
- GIVEN I am a logged-in user
- WHEN I navigate to the cart page
- THEN I should see all items with prices

### AC2: Checkout Information
- GIVEN I am on the cart page
- WHEN I click Checkout
- THEN I should see form fields for shipping info

## Business Rules
1. All fields are mandatory
2. Users must be logged in

## Technical Notes
- Use Playwright for automation
- Test Chrome, Firefox, Safari
```

## Performance

- **Lightweight** - No heavy dependencies
- **Fast startup** - Vite bundling
- **Efficient rendering** - React 18
- **Responsive UI** - CSS flexbox/grid
- **No network calls** - Works offline (mock mode)

## Browser Support

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

ISC

## Support & Contribution

For issues, questions, or contributions:
- Repository: https://github.com/mmanish2004/Hackathon
- Issues: https://github.com/mmanish2004/Hackathon/issues

## Release Notes

### Version 1.0.0 (Initial Release)
- ✅ Complete 6-step QA workflow
- ✅ User story upload and analysis
- ✅ Automated test plan generation
- ✅ Exploratory testing interface
- ✅ Playwright TypeScript automation generation
- ✅ Test execution and healing dashboard
- ✅ Comprehensive QA reporting
- ✅ Demo mode with sample data
- ✅ Security-first credential handling
- ✅ Human-in-the-loop approvals
- ✅ Mock service layer (ready for real API integration)
- ✅ Responsive design
- ✅ TypeScript throughout

## Future Enhancements

- [ ] Backend API integration
- [ ] Real LLM/AI service integration
- [ ] PDF/DOCX user story upload
- [ ] Playwright browser automation
- [ ] Database persistence
- [ ] User authentication
- [ ] Multi-user collaboration
- [ ] Real-time test execution
- [ ] Advanced reporting (charts, metrics)
- [ ] Integration with CI/CD pipelines
