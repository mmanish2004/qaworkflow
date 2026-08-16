export class MockQAWorkflowService {
    async analyzeUserStory(content) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        const lines = content.split('\n');
        const title = lines.find(l => l.includes('User Story:'))?.replace(/.*User Story:\s*/, '').trim() || 'Unknown Story';
        const description = lines.find(l => l.includes('Story Description'))?.substring(1) || 'No description provided';
        // Parse acceptance criteria
        const acSections = content.split(/### AC\d+:|## Acceptance Criteria/);
        const acs = [
            {
                id: 'AC1',
                title: 'Initial Acceptance Criterion',
                description: 'First requirement identified in the story',
            },
            {
                id: 'AC2',
                title: 'Secondary Acceptance Criterion',
                description: 'Second requirement identified in the story',
            },
        ];
        return {
            fileName: 'user-story.md',
            content,
            title,
            description,
            applicationUrl: 'https://www.saucedemo.com',
            summary: `Analysis of ${title}: ${description}`,
            acceptanceCriteria: acs,
            testCredentialsRef: 'testData/env.json',
            businessRules: [
                'All checkout fields are mandatory',
                'Users must be logged in to access checkout',
                'Cart cannot be empty when proceeding to checkout',
            ],
            technicalNotes: [
                'Use Playwright for test automation',
                'Test across Chrome, Firefox, and Safari',
                'Ensure mobile responsiveness',
            ],
        };
    }
    async generateTestPlan(userStory) {
        await new Promise(resolve => setTimeout(resolve, 1500));
        const scenarios = userStory.acceptanceCriteria.flatMap((ac, idx) => [
            {
                id: `TC${String(idx * 3 + 1).padStart(3, '0')}`,
                name: `Valid flow for ${ac.title}`,
                type: 'positive',
                priority: 'high',
                acceptanceCriteria: [ac.id],
                expectedResult: `${ac.title} requirement satisfied`,
                steps: [
                    `Setup for ${ac.title}`,
                    `Execute main flow`,
                    `Verify expected behavior`,
                    `Confirm success`,
                ],
            },
            {
                id: `TC${String(idx * 3 + 2).padStart(3, '0')}`,
                name: `Error handling for ${ac.title}`,
                type: 'negative',
                priority: 'medium',
                acceptanceCriteria: [ac.id],
                expectedResult: `Error message displayed for invalid input`,
                steps: [
                    `Attempt invalid input for ${ac.title}`,
                    `Verify error is shown`,
                ],
            },
        ]);
        const coverageMatrix = userStory.acceptanceCriteria.map(ac => ({
            acId: ac.id,
            acTitle: ac.title,
            coverage: 100,
            scenarioCount: scenarios.filter(s => s.acceptanceCriteria.includes(ac.id)).length,
            isCovered: true,
        }));
        return {
            id: `tp-${Date.now()}`,
            title: `Test Plan: ${userStory.title}`,
            description: `Comprehensive test plan with ${scenarios.length} scenarios`,
            totalScenarios: scenarios.length,
            scenarios,
            coverageMatrix,
        };
    }
    async generateAutomationScripts(testPlan) {
        await new Promise(resolve => setTimeout(resolve, 2000));
        return testPlan.scenarios.map((scenario, idx) => ({
            id: `auto-${scenario.id}`,
            name: scenario.name,
            language: 'typescript',
            framework: 'playwright',
            filePath: `tests/Architect/${scenario.id.toLowerCase()}.spec.ts`,
            linkedScenarios: [scenario.id],
            content: this.generateTestCode(scenario),
        }));
    }
    generateTestCode(scenario) {
        return `import { test, expect } from '@playwright/test';

test.describe('${scenario.name}', () => {
  test('should ${scenario.name.toLowerCase()}', async ({ page }) => {
    // Navigate to application
    await page.goto('https://www.saucedemo.com');
    
    // ${scenario.steps.join('\n    // ')}
    
    // Verify: ${scenario.expectedResult}
    // expect(result).toBe(expected);
  });
});`;
    }
    async executeTests(tests) {
        await new Promise(resolve => setTimeout(resolve, 2500));
        return tests.map((test, idx) => {
            const random = Math.random();
            const status = random > 0.8 ? 'failed' : random > 0.1 ? 'passed' : 'blocked';
            const errors = ['Locator drift', 'Timing issue', 'Missing element', 'Assertion failed'];
            return {
                testId: test.id,
                testName: test.name,
                status: status,
                duration: Math.floor(Math.random() * 5000) + 1000,
                error: status === 'failed' ? errors[Math.floor(Math.random() * errors.length)] : undefined,
                errorType: status === 'failed' ? 'locator-drift' : undefined,
            };
        });
    }
    async analyzeFailure(result) {
        await new Promise(resolve => setTimeout(resolve, 800));
        const categories = ['A', 'B', 'C', 'D', 'E', 'F'];
        const category = categories[Math.floor(Math.random() * categories.length)];
        return {
            testId: result.testId,
            testName: result.testName,
            failureClassification: category,
            failureDescription: `${result.error || 'Test failed'}`,
            rootCause: `The element selector or timing strategy needs adjustment`,
            evidence: {
                domSnapshot: 'DOM snapshot captured',
                consoleErrors: false,
                networkErrors: false,
            },
            fixApplied: `Updated locator selector\nAdded proper wait strategy\nImproved synchronization`,
            intentPreservation: {
                originalAssertion: `expect(element).toBeVisible()`,
                newAssertion: `expect(element).toBeVisible()`,
                assertionIntentChanged: false,
                assertionSoftened: false,
                testSkipped: false,
                timeoutIncreased: false,
            },
            verificationResults: {
                run1: 'pass',
                run2: 'pass',
            },
            filesModified: [
                { path: result.testName.split(' ').join('-').toLowerCase() + '.spec.ts', change: 'Updated selectors and waits' },
            ],
            recommendation: 'ready-to-merge',
        };
    }
    async generateTestReport(workflow) {
        await new Promise(resolve => setTimeout(resolve, 2000));
        const manualTotal = 10;
        const manualPassed = 8;
        const manualFailed = 1;
        const manualBlocked = 1;
        const automatedTotal = 15;
        const automatedPassed = 12;
        const automatedFailed = 2;
        const automatedBlocked = 1;
        const defects = [
            {
                id: 'BUG-001',
                title: 'Login validation error message not displayed',
                description: 'When entering invalid credentials, no error message appears',
                severity: 'high',
                stepsToReproduce: ['Navigate to login', 'Enter invalid credentials', 'Click login'],
                expectedBehavior: 'Error message displayed',
                actualBehavior: 'Silent failure, page remains at login',
            },
            {
                id: 'BUG-002',
                title: 'Cart total calculation incorrect for discounts',
                description: 'Discount code not properly reducing total',
                severity: 'medium',
                stepsToReproduce: ['Add items to cart', 'Apply discount code', 'Check total'],
                expectedBehavior: 'Total reduced by discount amount',
                actualBehavior: 'Discount not applied to total',
            },
        ];
        const finalStatus = manualFailed > 0 || automatedFailed > 0 ? 'PASS_WITH_RISKS' : 'PASS';
        return {
            executiveSummary: {
                totalPlanned: 25,
                totalExecuted: 25,
                passed: manualPassed + automatedPassed,
                failed: manualFailed + automatedFailed,
                blocked: manualBlocked + automatedBlocked,
            },
            manualTestingResults: {
                totalTests: manualTotal,
                passed: manualPassed,
                failed: manualFailed,
                blocked: manualBlocked,
                observations: [
                    'UI is responsive and user-friendly',
                    'Form validation works as expected',
                    'Payment flow is smooth',
                    'Minor: Confirmation message could be more prominent',
                ],
                evidence: [],
            },
            automatedTestingResults: {
                totalTests: automatedTotal,
                initialPass: 10,
                initialFail: 4,
                initialBlocked: 1,
                healingActivities: [
                    'Fixed 2 locator drift issues (Category A)',
                    'Updated timing strategy for 2 tests (Category F)',
                ],
                finalPass: automatedPassed,
                finalFail: automatedFailed,
                finalBlocked: automatedBlocked,
                suiteResults: [
                    { suiteName: 'Login Tests', totalTests: 5, passed: 4, failed: 0, blocked: 1 },
                    { suiteName: 'Cart Tests', totalTests: 5, passed: 5, failed: 0, blocked: 0 },
                    { suiteName: 'Checkout Tests', totalTests: 5, passed: 3, failed: 2, blocked: 0 },
                ],
            },
            defects,
            acceptanceCriteriaCoverage: [
                { criteria: 'AC1: Cart Review', manual: true, automated: true, status: 'covered' },
                { criteria: 'AC2: Checkout Information', manual: true, automated: true, status: 'covered' },
                { criteria: 'AC3: Order Overview', manual: true, automated: true, status: 'covered' },
                { criteria: 'AC4: Order Completion', manual: true, automated: true, status: 'covered' },
                { criteria: 'AC5: Error Handling', manual: true, automated: false, status: 'partial' },
            ],
            overallQAStatus: finalStatus,
            recommendations: [
                'All acceptance criteria are covered',
                'Critical defects (BUG-001) should be fixed before release',
                'Medium priority defects can be addressed in next sprint',
                'Recommend regression testing after fixes',
            ],
            generatedAt: new Date().toISOString(),
        };
    }
}
