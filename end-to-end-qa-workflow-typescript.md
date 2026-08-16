# End-to-End QA Workflow with Natural Language

> **Purpose:** A human-in-the-loop, end-to-end QA workflow that combines user-story analysis, test planning, exploratory testing, Playwright TypeScript automation, automated test healing, and final reporting.

## Workflow Overview

| Step | Phase | Primary Agent / Tool | Key Output |
|---|---|---|---|
| 1 | Read User Story | QA workflow / reviewer | Story summary, acceptance criteria, scope |
| 2 | Create Test Plan | `playwright-test-planner` | `specs/Architect-test-plan.md` |
| 3 | Exploratory Testing | Playwright MCP browser tools | Execution log, findings, screenshots |
| 4 | Generate Automation | `playwright-test-generator` | Playwright `.spec.ts` files |
| 5 | Execute & Heal | `playwright-test-healer` | Healed tests, healing reports, final results |
| 6 | Create Test Report | Test Reporting Agent | `test-report.md` |

## Project Structure

```text
user-stories/ArchitectScenario.md
testData/env.json
specs/Architect-test-plan.md
artifacts/screenshots/
tests/Architect/*.spec.ts
pages/
testdata/
.github/agents/playwright-test-planner.agent.md
.github/agents/playwright-test-generator.agent.md
.github/agents/playwright-test-healer.agent.md
test-report.md
```

This document defines a step-by-step QA workflow for user story, executed by multiple specialized Playwright AI agents, aligned with the current project structure:

- *User story:* user-stories/ArchitectScenario.md
- *Test credentials:* testData/env.json
- *Test plan:* specs/Architect-test-plan.md
- *Exploratory artifacts:* artifacts/screenshots/
- *Automation scripts:* tests/Architect/*.spec.ts
- *Agents:*
  - .github/agents/playwright-test-planner.agent.md
  - .github/agents/playwright-test-generator.agent.md
  - .github/agents/playwright-test-healer.agent.md
- *Final report:* test-report.md (project root)

## Human-in-the-Loop Guardrail (applies to every step)

> *STOP AFTER EACH STEP.* Do not proceed to the next step automatically. Present the step's output/artifacts to a human reviewer and explicitly ask:

> “Step N is complete. Here is what was produced: [summary]. Do you approve moving to Step N+1, or would you like changes first?”

- Wait for explicit human approval (“yes/approve/continue”) before starting the next step.
- If the human requests changes, apply them and re-present for review before continuing.
- If the human rejects the step or flags a blocking issue, halt the workflow and do not proceed further until resolved.
- Never mark the overall workflow “complete” without a final human sign-off in Step 6.

---

## STEP 1: Read User Story

### Prompt

I need to start a new testing workflow. Please read the user story from the file:

user-stories/ArchitectScenario.md

Read test credentials from testData/env.json (do not hardcode or duplicate them elsewhere).

Summarize the key requirements, acceptance criteria, and testing scope.


## STEP 1: Read User Story

### Expected Output

- Summary of the user story.
- List of acceptance criteria.
- Application URL and confirmation that credentials were sourced from `testData/env.json`.
- Key features to test.

### QA Guardrails

- **Do not print or log raw secret values** (passwords) from `testData/env.json` in any output, report, or console log; reference the file/field name instead.
- Flag if any acceptance criterion is ambiguous, untestable, or missing expected results before proceeding.
- Confirm the application URL is reachable/valid before treating the story as ready for planning.
- Verify the summary traces back to every acceptance criterion (AC1, AC2, AC3) with no criteria omitted or merged incorrectly.

### 🛑 Human Review Checkpoint

Present the user story summary and acceptance criteria list to the human reviewer. Ask:
**"Does this summary accurately capture story scope? Approve to proceed to Step 2 (Test Plan Creation)?"**
Do not continue until approved.

---

## STEP 2: Create Comprehensive Test Plan

### Agent

- **Agent Name:** `playwright-test-planner`
- **Goal:** Analyze the user story and acceptance criteria, explore the application, and create a comprehensive test plan.

### Prompt

Based on the user story that we just reviewed, use the **playwright-test-planner** agent to:

1. **Read configuration from the user story**

## STEP 1: Read User Story

### Expected Output

- Summary of the user story.
- List of acceptance criteria.
- Application URL and confirmation that credentials were sourced from `testData/env.json`.
- Key features to test.

### QA Guardrails

- **Do not print or log raw secret values** (passwords) from `testData/env.json` in any output, report, or console log; reference the file/field name instead.
- Flag if any acceptance criterion is ambiguous, untestable, or missing expected results before proceeding.
- Confirm the application URL is reachable/valid before treating the story as ready for planning.
- Verify the summary traces back to every acceptance criterion (AC1, AC2, AC3) with no criteria omitted or merged incorrectly.

### 🛑 Human Review Checkpoint

Present the user story summary and acceptance criteria list to the human reviewer. Ask:
**"Does this summary accurately capture story scope? Approve to proceed to Step 2 (Test Plan Creation)?"**
Do not continue until approved.

---

## STEP 2: Create Comprehensive Test Plan

### Agent

- **Agent Name:** `playwright-test-planner`
- **Goal:** Analyze the user story and acceptance criteria, explore the application, and create a comprehensive test plan.

### Prompt

Based on the user story that we just reviewed, use the **playwright-test-planner** agent to:

1. **Read configuration from the user story**
## STEP 2: Create Comprehensive Test Plan

### Expected Output

- Organized test scenarios with a clear structure (e.g., sections per acceptance criterion).
- Optional: **Browser exploration screenshots** (if needed) saved to `artifacts/screenshots/` and referenced from the test plan.

### QA Guardrails

- Every acceptance criterion (AC1, AC2, AC3) in the user story must map to **at least one** test scenario — do not leave any AC uncovered.
- Reject/flag any test scenario missing expected results, test data, or step-by-step instructions.
- Do not embed real credentials directly in `specs/Architect-test-plan.md` — reference `testData/env.json` instead.
- Ensure negative/edge-case scenarios (e.g., invalid login, boundary/empty inputs) are present, not just happy paths.
- Do not overwrite an existing `specs/Architect-test-plan.md` without confirming with the human reviewer if one already exists.

### 🛑 Human Review Checkpoint

Present the generated `specs/Architect-test-plan.md` (or a summary of scenario titles + AC coverage mapping) to the human reviewer. Ask:

**"Does the test plan sufficiently cover all acceptance criteria for the user story, including negative and edge cases? Approve to proceed to Step 3 (Exploratory Testing)?"**

Do not continue until approved.

---

## STEP 3: Perform Exploratory Testing

### Agent

- **Agent Name:** Uses Playwright MCP browser tools (manual exploratory assistant).
- **Goal:** Execute manual exploratory testing based on the generated test plan.

### Prompt

Now I need to perform **manual exploratory testing** using **Playwright MCP browser tools**.

1. **Read the test plan**

   - Open and read the test plan from:

## STEP 3: Perform Exploratory Testing
### Prompt

1. `specs/Architect-test-plan.md`

2. **Execute the test scenarios**
   - Use Playwright browser tools to **manually execute each test scenario** defined in the test plan.
   - Follow the **step-by-step instructions** in each test case.
   - For each step, verify that **expected results match actual results**.
   - Capture **screenshots** at key steps and at any **error states**.

3. **Document findings**
   - For every test scenario, document:
     - **Test execution result:** Passed / Failed / Blocked.
     - Any **UI inconsistencies** or **unexpected behaviors**.
     - Any **missing validations** or **bugs** discovered.
   - Attach or reference **screenshots** as evidence.

### Expected Output

- A detailed **manual test execution log**, including:
  - Execution result for each scenario.
  - Notes and observations per step (where relevant).
  - **Screenshots** of the application at various states (normal flow and error conditions), saved to `artifacts/screenshots/`.
- A **list of observations and findings**, including potential bugs or UX issues discovered during exploratory testing.

### QA Guardrails

- Every scenario in `specs/Architect-test-plan.md` must have a recorded result (Passed / Failed / Blocked) — none left unexecuted without explanation.
- Do not silently skip or "assume pass" on any scenario that could not actually be verified; mark it **Blocked** with a reason instead.
- Capture a screenshot for every **Failed** or unexpected-behavior state as evidence; do not describe a failure without visual/console evidence.
- Never enter real production data or credentials outside of `testData/env.json`'s designated test account.
- Flag any discovered defect immediately rather than deferring it silently to later steps.

### 🔴 Human Review Checkpoint

Present the exploratory test execution log, screenshots, and findings to the human reviewer. Ask: **"Here are the exploratory testing results and any issues found. Approve to proceed to Step 4 (Automation Script Generation)?"** Do not continue until approved.

---

## STEP 4: Generate Automation Scripts
> **Language:** All generated Playwright automation must use **TypeScript** (`.spec.ts`), not JavaScript.



### Agent

- **Agent Name:** `playwright-test-generator`
- **Goal:** Convert the test plan and exploratory insights into robust Playwright automation scripts.

### Inputs

- Test plan file:
  `specs/Architect-test-plan.md`
- Exploratory testing results from **Step 3**:
  - Actual element selectors and locators used.
  - Observed UI behaviors, timing, and quirks.

### Prompt

Now I need to create automated test scripts using the **`playwright-test-generator`** agent.

1. **Review the existing artifacts**
   - Read the **test plan** from:
     - `specs/Architect-test-plan.md`
   - Read the **exploratory testing results** from Step 3 (including selectors, locators, and UI insights).

2. **Use insights from exploratory testing**
   - Reuse the **element selectors and locators** that were confirmed to work in Step 3.
   - Prefer **stable element properties**.

### End-to-End QA Workflow with Natural Language
## STEP 4: Generate Automation Scripts
### Prompt

- IDs.
- `data-*` attributes.
- ARIA roles and accessible names.
- Apply **wait strategies** appropriate to observed behavior (network latency, animations, delayed rendering).
- Incorporate any **workarounds for UI quirks** discovered (e.g., double-clicks, extra waits, scrolls).

3. **Generate Playwright TypeScript automation scripts**
   - Create a **test script for each test scenario** from the test plan.
   - Organize scripts into suite files under:
     - `tests/Architect/` (consistent with existing suites: `ac1-invalid-login.spec.ts`, `ac2-valid-login.spec.ts`, `ac3-select-client.spec.ts`).
   - Use the **test case names and steps** from the test plan as the basis for:
     - Test names.
     - Test steps.
     - Assertions.

4. **Script requirements**

   All generated scripts must:

   - Follow **Playwright best practices** (from `playwright-e2e` skill).
   - Use proper **assertions** with `expect()`.
   - Use **descriptive test names** consistent with the test plan.
   - Use **robust selectors** discovered during exploratory testing.
   - Include **comments** for complex steps or workarounds.
   - Use appropriate **wait strategies** (no arbitrary `waitForTimeout`).
   - Include proper **test hooks** (`beforeEach`, `afterEach`) for setup/teardown.
   - Store locators and page functions separately in the `pages/` folder.
   - Import test data from the `testdata/` folder.
   - No inline test data — always load from `testdata/*.json`.
   - If a required page object does not exist, ask before creating one.

5. **Test execution**

   - After generating the scripts, **run the Playwright tests** to verify they execute and report results.

## STEP 4: Generate Automation Scripts

#### 🔴 Human Review Checkpoint

Present the list of generated/updated script files under `tests/Architect/` and the initial run summary to the human reviewer. Ask: **"Here are the generated automation scripts and their first-run results. Approve to proceed to Step 5 (Execute & Heal)?"** Do not continue until approved.

---

## STEP 5: Execute and Heal Automation Tests

### Agent

- **Agent Name:** `playwright-test-healer`
- **Goal:** Execute all automated tests and automatically heal failing tests.

### Prompt

Now I need to **execute the generated automation scripts** and **heal any failures** using the **`playwright-test-healer`** agent.

1. **Execute all tests**
   - Run all automation scripts located in:
     `tests/Architect/`

2. **Identify failing tests**
   - Collect execution results and **identify all failing test cases**.

3. **Heal failing tests**
   - For each failing test:
     - Use the **`playwright-test-healer`** agent to:
       - Analyze the failure:
         - Selector issues.
         - Timing / synchronization problems.
         - Assertion mismatches.
         - Environment or data setup issues.
       - Propose and apply fixes.


## STEP 5: Execute and Heal Automation Tests

### Healing Principles

#### Disallowed Changes

- Modifying test data files to make a test pass.
- Deleting a test.
- Commenting out failing assertions.
- Adding try/catch to swallow assertion failures.

### Diagnostic Workflow

#### Step 1 — Classify the Failure

| Category | Description | Action |
|---|---|---|
| A | Locator drift (element there, name/role changed) | Fix locator |
| B | UI restructure (element moved) | Update steps |
| C | Copy change (text on screen changed) | Update text assertion after verifying |
| D | Real regression (feature broken) | Report the bug — do NOT touch the test |
| E | Environment issue (app down, seed broken) | Report — do NOT touch the test |
| F | Flakiness (race condition, timing) | Add a proper wait tied to a real state |

#### Step 2 — Reproduce in a Live Browser

- Navigate to the URL the test targets.
- Take a snapshot to see the current DOM.
- Compare what the test expects vs. what actually exists.

#### Step 3 — Check for Real Failures Before Assuming Locator Drift

- Read `browser_console_messages` — any JavaScript errors?
- Read `browser_network_requests` — any 4xx or 5xx responses?
- If the app is broken, the test SHOULD fail. Report the bug — do not "heal" the test.

#### Step 4 — Apply the Fix

Only for categories A, B, C, or F:
- Change as few lines as possible.
- Keep the locator priority order.
- Do not touch code outside the failing spec without human approval.

#### Step 5 — Verify

- Run the test twice.
- Both runs must pass.
- Report the result.

### Output Format (Mandatory)

After every healing session, produce this report:

```markdown
# Healer Report — <test-file-path>

### Failure classification
<A / B / C / D / E / F> — <one-line explanation>

### Root cause
<Plain-English description>

### Evidence gathered
- DOM snapshot: <what you saw>
- Console errors: <yes/no + details>
- Network errors: <yes/no + details>

### Fix applied
<Exact diff — before and after with the line numbers>

### Intent preservation check
- Original assertion: <exact code>
- New assertion: <exact code>

- New assertion: <exact code>
- Did assertion intent change? <YES/NO>
- Was any assertion softened? <YES/NO>
- Was any test skipped? <YES/NO>
- Was any timeout increased? <YES/NO>

### Test result
- Run 1: <PASS/FAIL>
- Run 2: <PASS/FAIL>

### Files modified
- <path/to/file> — <what changed>

### Recommendation
- Ready to merge — clean fix
- Needs human review — <reason>
- Do not merge — root cause is a real bug: <what to file>

4. Do NOT keep iterating hoping something works.

### Guiding Principle

> Your job is to be a rigorous, honest diagnostician — not a helpful assistant that makes tests pass. A test that passes
for the wrong reason is a hole in the safety net.
>
> When in doubt: report, don't ship.

### 🔴 Human Review Checkpoint

Present the before/after execution summary, list of healed tests with the changes applied, and any tests that could not
be healed to the human reviewer. Ask: **"Here are the healing results and final pass/fail counts. Approve to proceed to
Step 6 (Test Report Generation)?"** Do not continue until approved.

---

## STEP 6: Create Test Report

### Agent

- **Agent Name:** Test Reporting Agent (aggregator)
- **Goal:** Compile a comprehensive test execution report across manual and automated efforts.

### Prompt

Now I need to create a **comprehensive test execution report** based on:

- Manual exploratory testing.
- Automation execution.
- Healing activities.

1. **Gather Inputs**
   - **Step 3:** Manual exploratory testing results.
   - **Step 4:** Generated automation scripts and their scope.


## STEP 6: Create Test Report

### Prompt

2. **create report file**
   - Generate a markdown report at:
     - `test-report.md` (project root, consistent with the existing report file)

3. **Report structure**

   The report must contain the following sections:

   #### 1. Executive Summary

   - Total **test cases planned**.
   - Test cases **executed** (manual + automated).
   - Overall **Pass/Fail/Blocked** status.
   - High-level comments on application quality and readiness.

   #### 2. Manual Test Results

   - Summary of results from **Step 3** exploratory testing.
   - Key **screenshots and observations** (with links/paths to screenshots).
   - List of **issues found** during manual testing.

   #### 3. Automated Test Results

   - Initial automation execution results from **Step 5**:
     - Total tests, pass/fail counts, notable failures.
   - **Healing activities** performed:
     - Description of common failure types and fixes.
   - Final test execution results **after healing**:
     - Final pass/fail/blocked counts.
   - Test suite execution summary:
     - Breakdown per suite/file in `tests/Architect/`.
     - Pass/fail count for each suite.

   #### 4. Defects Log

### Prompt

#### 4. Defects Log

For any failed tests (manual or automated), document:

- **Issue ID** (or temporary ID if not logged in a bug tracker).
- **Severity** (Critical / High / Medium / Low).
- **Title and Description**.
- **Steps to Reproduce**.
- **Expected vs Actual Behavior**.
- **Screenshots / Evidence** (paths or embedded links).
- **Environment details** (URL, browser, version, test data).

#### 5. Test Coverage Analysis

- Map test cases to **acceptance criteria** from User Story.
- Identify which criteria are covered by:
  - **Manual tests**.
  - **Automated tests**.
- Highlight any **gaps in coverage** or untested areas.

#### 6. Summary and Recommendations

- Overall **quality assessment** for the User Story feature.
- Identified **risk areas**.
- **Next steps**:
  - Additional tests to add.
  - Technical or UX improvements.
  - Regression considerations.

### Expected Output

- A comprehensive Markdown report at:
  `test-report.md`
- Clear **PASS/FAIL statistics** for all test scenarios.
- Detailed **bug reports** for all failures.
- A **complete test coverage analysis** mapped to acceptance criteria.

Expected Output

Detailed bug reports for all failures.
A complete test coverage analysis, mapped to acceptance criteria.
References to evidence and screenshots captured during the workflow (artifacts/screenshots/).
QA Guardrails
The report's pass/fail counts must reconcile exactly with Step 3 (manual) and Step 5 (automated, post-healing) results — no unexplained discrepancies.
Every failed test/scenario must have a corresponding entry in the Defects Log — no failure left undocumented.
Do not mark overall quality as "ready for release"/"PASS" if any acceptance criterion has a known unresolved defect or coverage gap — surface it in Summary and Recommendations instead.
Do not include actual credential values anywhere in the report; reference testData/env.json by name only.
Coverage analysis must explicitly list any acceptance criteria that are not covered by either manual or automated tests.
🟥 Human Review Checkpoint (Final Sign-off)

Present the full test-report.md to the human reviewer. Ask: "Here is the final test report with coverage analysis and defects log. Do you approve this as the final QA deliverable, or are further changes/re-testing needed?" The workflow is only considered complete after this explicit human sign-off.
