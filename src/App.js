import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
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
    const handleStepClick = (stepId) => {
        if (workflow.workflow.steps[stepId - 1].approved || stepId <= workflow.workflow.currentStep) {
            // Allow navigation to completed or current steps
        }
    };
    const renderStepContent = () => {
        const currentStepId = workflow.workflow.currentStep;
        switch (currentStepId) {
            case 1:
                return (_jsxs("div", { className: "step-content-container", children: [_jsxs("div", { className: "step-header", children: [_jsxs("div", { children: [_jsx("h1", { className: "step-title", children: "\uD83D\uDCD6 Read & Analyze User Story" }), _jsx("p", { className: "step-description", children: "Upload and analyze your requirement or user story file" })] }), _jsx("button", { className: "btn btn-secondary", onClick: workflow.loadDemoData, style: { marginLeft: 'auto' }, children: "\uD83C\uDFAC Load Demo Data" })] }), _jsx(FileUploader, { onFileSelect: async (content) => {
                                try {
                                    await workflow.uploadUserStory(content);
                                }
                                catch (err) {
                                    console.error(err);
                                }
                            }, isLoading: workflow.isLoading }), workflow.workflow.userStory && (_jsxs(_Fragment, { children: [_jsx(StorySummary, { story: workflow.workflow.userStory }), _jsx(AcceptanceCriteria, { criteria: workflow.workflow.userStory.acceptanceCriteria }), _jsx(ApprovalPanel, { onApprove: () => workflow.approveStep(1), onReject: () => workflow.rejectStep(1, 'User rejected Step 1'), onRequestChanges: () => {
                                        workflow.setRequestingChanges(true);
                                    }, isLoading: workflow.isLoading })] })), workflow.error && (_jsxs("div", { style: {
                                padding: '1rem',
                                backgroundColor: '#fee2e2',
                                border: '1px solid #fca5a5',
                                borderRadius: '0.5rem',
                                color: '#991b1b',
                                marginTop: '1rem',
                            }, children: [_jsx("strong", { children: "Error:" }), " ", workflow.error] }))] }));
            case 2:
                return (_jsxs("div", { className: "step-content-container", children: [_jsxs("div", { className: "step-header", children: [_jsxs("div", { children: [_jsx("h1", { className: "step-title", children: "\uD83D\uDCCB Create Comprehensive Test Plan" }), _jsx("p", { className: "step-description", children: "Generate test scenarios and verify acceptance criteria coverage" })] }), !workflow.workflow.testPlan && (_jsx("button", { className: "btn btn-primary", onClick: workflow.generateTestPlan, disabled: workflow.isLoading || !workflow.workflow.userStory, children: workflow.isLoading ? '⏳ Generating...' : '✨ Generate Test Plan' }))] }), workflow.workflow.userStory && (_jsxs(_Fragment, { children: [_jsx(TestPlanComponent, { testPlan: workflow.workflow.testPlan, isLoading: workflow.isLoading }), workflow.workflow.testPlan && (_jsx(ApprovalPanel, { onApprove: () => workflow.approveStep(2), onReject: () => workflow.rejectStep(2, 'User rejected Step 2'), onRequestChanges: () => {
                                        workflow.setRequestingChanges(true);
                                    }, isLoading: workflow.isLoading }))] })), workflow.error && (_jsxs("div", { style: { padding: '1rem', backgroundColor: '#fee2e2', borderRadius: '0.5rem', color: '#991b1b', marginTop: '1rem' }, children: [_jsx("strong", { children: "Error:" }), " ", workflow.error] }))] }));
            case 3:
                return (_jsxs("div", { className: "step-content-container", children: [_jsxs("div", { className: "step-header", children: [_jsx("h1", { className: "step-title", children: "\uD83D\uDD0D Perform Exploratory Testing" }), _jsx("p", { className: "step-description", children: "Execute manual testing and document findings" })] }), workflow.workflow.testPlan && (_jsxs(_Fragment, { children: [_jsx(ExploratoryTesting, { testPlan: workflow.workflow.testPlan, results: exploratoryResults, onUpdateResult: (scenarioId, result) => {
                                        const updated = exploratoryResults.map(r => r.scenarioId === scenarioId
                                            ? { ...r, ...result }
                                            : r);
                                        if (!exploratoryResults.find(r => r.scenarioId === scenarioId)) {
                                            updated.push({
                                                scenarioId,
                                                scenarioName: workflow.workflow.testPlan?.scenarios.find(s => s.id === scenarioId)?.name || '',
                                                status: 'not-executed',
                                                ...result,
                                            });
                                        }
                                        setExploratoryResults(updated);
                                    }, isLoading: workflow.isLoading }), _jsx(ApprovalPanel, { onApprove: () => {
                                        workflow.approveStep(3);
                                    }, onReject: () => workflow.rejectStep(3, 'User rejected Step 3'), onRequestChanges: () => {
                                        workflow.setRequestingChanges(true);
                                    }, isLoading: workflow.isLoading })] }))] }));
            case 4:
                return (_jsxs("div", { className: "step-content-container", children: [_jsxs("div", { className: "step-header", children: [_jsxs("div", { children: [_jsx("h1", { className: "step-title", children: "\u2699\uFE0F Generate Playwright Automation" }), _jsx("p", { className: "step-description", children: "Generate TypeScript test scripts based on test plan" })] }), !workflow.workflow.automationTests && (_jsx("button", { className: "btn btn-primary", onClick: workflow.generateAutomation, disabled: workflow.isLoading || !workflow.workflow.testPlan, children: workflow.isLoading ? '⏳ Generating...' : '🎯 Generate Tests' }))] }), workflow.workflow.automationTests && (_jsxs("div", { style: { padding: '1.5rem', backgroundColor: '#dcfce7', borderRadius: '0.5rem', marginBottom: '1.5rem', borderLeft: '4px solid #10b981' }, children: [_jsxs("p", { style: { margin: 0, color: '#166534' }, children: ["\u2713 Generated ", workflow.workflow.automationTests.length, " Playwright TypeScript test files"] }), _jsx("small", { style: { color: '#065f46' }, children: "Location: tests/Architect/*.spec.ts" })] })), workflow.workflow.automationTests?.map(test => (_jsxs("div", { style: { marginBottom: '1rem', padding: '1rem', backgroundColor: '#f3f4f6', borderRadius: '0.5rem', borderLeft: '4px solid #3b82f6' }, children: [_jsx("p", { style: { margin: 0, fontWeight: 600 }, children: test.name }), _jsx("small", { style: { color: '#6b7280' }, children: test.filePath }), _jsx("pre", { style: { marginTop: '0.5rem', backgroundColor: 'white', padding: '0.5rem', borderRadius: '0.375rem', overflow: 'auto', fontSize: '0.75rem', border: '1px solid #e5e7eb' }, children: test.content })] }, test.id))), workflow.workflow.automationTests && (_jsx(ApprovalPanel, { onApprove: () => workflow.approveStep(4), onReject: () => workflow.rejectStep(4, 'User rejected Step 4'), onRequestChanges: () => {
                                workflow.setRequestingChanges(true);
                            }, isLoading: workflow.isLoading }))] }));
            case 5:
                return (_jsxs("div", { className: "step-content-container", children: [_jsxs("div", { className: "step-header", children: [_jsx("h1", { className: "step-title", children: "\uD83D\uDD27 Execute & Heal Automation Tests" }), _jsx("p", { className: "step-description", children: "Execute tests and diagnose/heal failures" })] }), workflow.workflow.automationTests && (_jsxs(_Fragment, { children: [_jsx(AutomationExecution, { tests: workflow.workflow.automationTests, results: workflow.workflow.executionResults || [], isLoading: workflow.isLoading, onExecuteTests: workflow.executeTests }), workflow.workflow.executionResults && workflow.workflow.executionResults.length > 0 && (_jsx("button", { className: "btn btn-primary", onClick: workflow.healFailures, disabled: workflow.isLoading, style: { marginTop: '1.5rem' }, children: workflow.isLoading ? '⏳ Healing...' : '🩹 Analyze & Heal Failures' })), workflow.workflow.healingReports && workflow.workflow.healingReports.length > 0 && (_jsxs(_Fragment, { children: [_jsx(HealingReportComponent, { reports: workflow.workflow.healingReports, isLoading: workflow.isLoading, onHealFailures: workflow.healFailures }), _jsx(ApprovalPanel, { onApprove: () => workflow.approveStep(5), onReject: () => workflow.rejectStep(5, 'User rejected Step 5'), onRequestChanges: () => {
                                                workflow.setRequestingChanges(true);
                                            }, isLoading: workflow.isLoading })] }))] }))] }));
            case 6:
                return (_jsxs("div", { className: "step-content-container", children: [_jsxs("div", { className: "step-header", children: [_jsx("h1", { className: "step-title", children: "\uD83D\uDCCA Generate Final QA Test Report" }), _jsx("p", { className: "step-description", children: "Comprehensive test report and release readiness assessment" })] }), !workflow.workflow.testReport && (_jsx("button", { className: "btn btn-primary", onClick: workflow.generateTestReport, disabled: workflow.isLoading, children: workflow.isLoading ? '⏳ Generating...' : '📄 Generate Final Report' })), workflow.workflow.testReport && (_jsxs(_Fragment, { children: [_jsx(TestReportComponent, { report: workflow.workflow.testReport, isLoading: workflow.isLoading, onGenerateReport: workflow.generateTestReport }), _jsx(ApprovalPanel, { onApprove: () => workflow.approveStep(6), onReject: () => workflow.rejectStep(6, 'User rejected Step 6'), onRequestChanges: () => {
                                        workflow.setRequestingChanges(true);
                                    }, isLoading: workflow.isLoading }), workflow.workflow.steps[5].approved && (_jsxs("div", { style: { padding: '1.5rem', backgroundColor: '#dcfce7', borderRadius: '0.5rem', marginTop: '1.5rem', textAlign: 'center', border: '2px solid #10b981' }, children: [_jsx("h2", { style: { margin: '0 0 0.5rem', color: '#166534' }, children: "\u2713 QA Workflow Completed" }), _jsx("p", { style: { margin: 0, color: '#065f46' }, children: "All steps completed and approved. Ready for submission." })] }))] }))] }));
            default:
                return _jsx("div", { className: "step-content-container", children: "Unknown step" });
        }
    };
    return (_jsxs("div", { id: "root", style: { height: '100vh', display: 'flex', flexDirection: 'column' }, children: [_jsx(Header, { workflowId: workflow.workflow.id, demoMode: workflow.workflow.demoMode }), _jsxs("div", { className: "main-container", style: { flex: 1, display: 'flex', overflow: 'hidden' }, children: [_jsx(Sidebar, { steps: workflow.workflow.steps, currentStep: workflow.workflow.currentStep, onStepClick: handleStepClick }), _jsx("div", { className: "content-area", style: { flex: 1, overflow: 'auto' }, children: renderStepContent() })] })] }));
}
export default App;
