import { useState, useEffect } from 'react';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { ApprovalPanel } from './components/workflow/ApprovalPanel';
import { FileUploader } from './components/user-story/FileUploader';
import { StorySummary } from './components/user-story/StorySummary';
import { AcceptanceCriteria } from './components/user-story/AcceptanceCriteria';
import { TestPlanComponent } from './components/test-plan/TestPlan';
import { ExploratoryTesting } from './components/exploratory/ExploratoryTesting';
import { AutomationExecution } from './components/automation/ExecutionDashboard';
import { HealingReportComponent } from './components/automation/HealingReport';
import { TestReportComponent } from './components/report/TestReport';
import { useQAWorkflow } from './hooks/useQAWorkflow';
import './styles/index.css';
import './styles/layout.css';
import './styles/components.css';

function App() {
  const workflow = useQAWorkflow();
  const [exploratoryResults, setExploratoryResults] = useState(workflow.workflow.exploratoryResults || []);

  useEffect(() => {
    // Initialize workflow on mount
    workflow.initializeWorkflow();
  }, []);

  const handleStepClick = (stepId: number) => {
    if (workflow.workflow.steps[stepId - 1].approved || stepId <= workflow.workflow.currentStep) {
      // Allow navigation to completed or current steps
    }
  };

  const renderStepContent = () => {
    const currentStepId = workflow.workflow.currentStep;

    switch (currentStepId) {
      case 1:
        return (
          <div className="step-content-container">
            <div className="step-header">
              <div>
                <h1 className="step-title">📖 Read & Analyze User Story</h1>
                <p className="step-description">Upload and analyze your requirement or user story file</p>
              </div>
              <button
                className="btn btn-secondary"
                onClick={workflow.loadDemoData}
                style={{ marginLeft: 'auto' }}
              >
                🎬 Load Demo Data
              </button>
            </div>

            <FileUploader
              onFileSelect={async (content) => {
                try {
                  await workflow.uploadUserStory(content);
                } catch (err) {
                  console.error(err);
                }
              }}
              isLoading={workflow.isLoading}
            />

            {workflow.workflow.userStory && (
              <>
                <StorySummary story={workflow.workflow.userStory} />
                <AcceptanceCriteria criteria={workflow.workflow.userStory.acceptanceCriteria} />
                <ApprovalPanel
                  onApprove={() => workflow.approveStep(1)}
                  onReject={() => workflow.rejectStep(1, 'User rejected Step 1')}
                  onRequestChanges={() => {
                    workflow.setRequestingChanges(true);
                  }}
                  isLoading={workflow.isLoading}
                />
              </>
            )}

            {workflow.error && (
              <div
                style={{
                  padding: '1rem',
                  backgroundColor: '#fee2e2',
                  border: '1px solid #fca5a5',
                  borderRadius: '0.5rem',
                  color: '#991b1b',
                  marginTop: '1rem',
                }}
              >
                <strong>Error:</strong> {workflow.error}
              </div>
            )}
          </div>
        );

      case 2:
        return (
          <div className="step-content-container">
            <div className="step-header">
              <div>
                <h1 className="step-title">📋 Create Comprehensive Test Plan</h1>
                <p className="step-description">Generate test scenarios and verify acceptance criteria coverage</p>
              </div>
              {!workflow.workflow.testPlan && (
                <button
                  className="btn btn-primary"
                  onClick={workflow.generateTestPlan}
                  disabled={workflow.isLoading || !workflow.workflow.userStory}
                >
                  {workflow.isLoading ? '⏳ Generating...' : '✨ Generate Test Plan'}
                </button>
              )}
            </div>

            {workflow.workflow.userStory && (
              <>
                <TestPlanComponent
                  testPlan={workflow.workflow.testPlan}
                  isLoading={workflow.isLoading}
                />
                {workflow.workflow.testPlan && (
                  <ApprovalPanel
                    onApprove={() => workflow.approveStep(2)}
                    onReject={() => workflow.rejectStep(2, 'User rejected Step 2')}
                    onRequestChanges={() => {
                      workflow.setRequestingChanges(true);
                    }}
                    isLoading={workflow.isLoading}
                  />
                )}
              </>
            )}

            {workflow.error && (
              <div style={{ padding: '1rem', backgroundColor: '#fee2e2', borderRadius: '0.5rem', color: '#991b1b', marginTop: '1rem' }}>
                <strong>Error:</strong> {workflow.error}
              </div>
            )}
          </div>
        );

      case 3:
        return (
          <div className="step-content-container">
            <div className="step-header">
              <h1 className="step-title">🔍 Perform Exploratory Testing</h1>
              <p className="step-description">Execute manual testing and document findings</p>
            </div>

            {workflow.workflow.testPlan && (
              <>
                <ExploratoryTesting
                  testPlan={workflow.workflow.testPlan}
                  results={exploratoryResults}
                  onUpdateResult={(scenarioId, result) => {
                    const updated = exploratoryResults.map(r =>
                      r.scenarioId === scenarioId
                        ? { ...r, ...result }
                        : r
                    );
                    if (!exploratoryResults.find(r => r.scenarioId === scenarioId)) {
                      updated.push({
                        scenarioId,
                        scenarioName: workflow.workflow.testPlan?.scenarios.find(s => s.id === scenarioId)?.name || '',
                        status: 'not-executed',
                        ...result,
                      });
                    }
                    setExploratoryResults(updated);
                  }}
                  isLoading={workflow.isLoading}
                />
                <ApprovalPanel
                  onApprove={() => {
                    workflow.approveStep(3);
                  }}
                  onReject={() => workflow.rejectStep(3, 'User rejected Step 3')}
                  onRequestChanges={() => {
                    workflow.setRequestingChanges(true);
                  }}
                  isLoading={workflow.isLoading}
                />
              </>
            )}
          </div>
        );

      case 4:
        return (
          <div className="step-content-container">
            <div className="step-header">
              <div>
                <h1 className="step-title">⚙️ Generate Playwright Automation</h1>
                <p className="step-description">Generate TypeScript test scripts based on test plan</p>
              </div>
              {!workflow.workflow.automationTests && (
                <button
                  className="btn btn-primary"
                  onClick={workflow.generateAutomation}
                  disabled={workflow.isLoading || !workflow.workflow.testPlan}
                >
                  {workflow.isLoading ? '⏳ Generating...' : '🎯 Generate Tests'}
                </button>
              )}
            </div>

            {workflow.workflow.automationTests && (
              <div style={{ padding: '1.5rem', backgroundColor: '#dcfce7', borderRadius: '0.5rem', marginBottom: '1.5rem', borderLeft: '4px solid #10b981' }}>
                <p style={{ margin: 0, color: '#166534' }}>
                  ✓ Generated {workflow.workflow.automationTests.length} Playwright TypeScript test files
                </p>
                <small style={{ color: '#065f46' }}>
                  Location: tests/Architect/*.spec.ts
                </small>
              </div>
            )}

            {workflow.workflow.automationTests?.map(test => (
              <div key={test.id} style={{ marginBottom: '1rem', padding: '1rem', backgroundColor: '#f3f4f6', borderRadius: '0.5rem', borderLeft: '4px solid #3b82f6' }}>
                <p style={{ margin: 0, fontWeight: 600 }}>{test.name}</p>
                <small style={{ color: '#6b7280' }}>{test.filePath}</small>
                <pre style={{ marginTop: '0.5rem', backgroundColor: 'white', padding: '0.5rem', borderRadius: '0.375rem', overflow: 'auto', fontSize: '0.75rem', border: '1px solid #e5e7eb' }}>
                  {test.content}
                </pre>
              </div>
            ))}

            {workflow.workflow.automationTests && (
              <ApprovalPanel
                onApprove={() => workflow.approveStep(4)}
                onReject={() => workflow.rejectStep(4, 'User rejected Step 4')}
                onRequestChanges={() => {
                  workflow.setRequestingChanges(true);
                }}
                isLoading={workflow.isLoading}
              />
            )}
          </div>
        );

      case 5:
        return (
          <div className="step-content-container">
            <div className="step-header">
              <h1 className="step-title">🔧 Execute & Heal Automation Tests</h1>
              <p className="step-description">Execute tests and diagnose/heal failures</p>
            </div>

            {workflow.workflow.automationTests && (
              <>
                <AutomationExecution
                  tests={workflow.workflow.automationTests}
                  results={workflow.workflow.executionResults || []}
                  isLoading={workflow.isLoading}
                  onExecuteTests={workflow.executeTests}
                />
                {workflow.workflow.executionResults && workflow.workflow.executionResults.length > 0 && (
                  <button
                    className="btn btn-primary"
                    onClick={workflow.healFailures}
                    disabled={workflow.isLoading}
                    style={{ marginTop: '1.5rem' }}
                  >
                    {workflow.isLoading ? '⏳ Healing...' : '🩹 Analyze & Heal Failures'}
                  </button>
                )}
                {workflow.workflow.healingReports && workflow.workflow.healingReports.length > 0 && (
                  <>
                    <HealingReportComponent
                      reports={workflow.workflow.healingReports}
                      isLoading={workflow.isLoading}
                      onHealFailures={workflow.healFailures}
                    />
                    <ApprovalPanel
                      onApprove={() => workflow.approveStep(5)}
                      onReject={() => workflow.rejectStep(5, 'User rejected Step 5')}
                      onRequestChanges={() => {
                        workflow.setRequestingChanges(true);
                      }}
                      isLoading={workflow.isLoading}
                    />
                  </>
                )}
              </>
            )}
          </div>
        );

      case 6:
        return (
          <div className="step-content-container">
            <div className="step-header">
              <h1 className="step-title">📊 Generate Final QA Test Report</h1>
              <p className="step-description">Comprehensive test report and release readiness assessment</p>
            </div>

            {!workflow.workflow.testReport && (
              <button
                className="btn btn-primary"
                onClick={workflow.generateTestReport}
                disabled={workflow.isLoading}
              >
                {workflow.isLoading ? '⏳ Generating...' : '📄 Generate Final Report'}
              </button>
            )}

            {workflow.workflow.testReport && (
              <>
                <TestReportComponent
                  report={workflow.workflow.testReport}
                  isLoading={workflow.isLoading}
                  onGenerateReport={workflow.generateTestReport}
                />
                <ApprovalPanel
                  onApprove={() => workflow.approveStep(6)}
                  onReject={() => workflow.rejectStep(6, 'User rejected Step 6')}
                  onRequestChanges={() => {
                    workflow.setRequestingChanges(true);
                  }}
                  isLoading={workflow.isLoading}
                />
                {workflow.workflow.steps[5].approved && (
                  <div style={{ padding: '1.5rem', backgroundColor: '#dcfce7', borderRadius: '0.5rem', marginTop: '1.5rem', textAlign: 'center', border: '2px solid #10b981' }}>
                    <h2 style={{ margin: '0 0 0.5rem', color: '#166534' }}>✓ QA Workflow Completed</h2>
                    <p style={{ margin: 0, color: '#065f46' }}>All steps completed and approved. Ready for submission.</p>
                  </div>
                )}
              </>
            )}
          </div>
        );

      default:
        return <div className="step-content-container">Unknown step</div>;
    }
  };

  return (
    <div id="root" style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header workflowId={workflow.workflow.id} demoMode={workflow.workflow.demoMode} />
      <div className="main-container" style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        <Sidebar
          steps={workflow.workflow.steps}
          currentStep={workflow.workflow.currentStep}
          onStepClick={handleStepClick}
        />
        <div className="content-area" style={{ flex: 1, overflow: 'auto' }}>
          {renderStepContent()}
        </div>
      </div>
    </div>
  );
}

export default App;
