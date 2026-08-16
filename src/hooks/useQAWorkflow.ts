import { useReducer, useCallback, useState } from 'react';
import { QAWorkflow, WorkflowStep, UserStory, TestPlan, ExploratoryTest, AutomationTest, TestExecutionResult, HealingReport, TestReport, FinalStatus } from '../types/qa';
import { qaWorkflowSteps, demoWorkflowData } from '../data/workflowDefinition';
import { MockQAWorkflowService } from '../services/qaWorkflowService';

type WorkflowAction = 
  | { type: 'INITIALIZE_WORKFLOW' }
  | { type: 'SET_USER_STORY'; payload: UserStory }
  | { type: 'APPROVE_STEP'; payload: number }
  | { type: 'REJECT_STEP'; payload: number; feedback: string }
  | { type: 'REQUEST_CHANGES'; payload: number; feedback: string }
  | { type: 'SET_TEST_PLAN'; payload: TestPlan }
  | { type: 'SET_EXPLORATORY_RESULTS'; payload: ExploratoryTest[] }
  | { type: 'SET_AUTOMATION_TESTS'; payload: AutomationTest[] }
  | { type: 'SET_EXECUTION_RESULTS'; payload: TestExecutionResult[] }
  | { type: 'SET_HEALING_REPORTS'; payload: HealingReport[] }
  | { type: 'SET_TEST_REPORT'; payload: TestReport }
  | { type: 'SET_FINAL_STATUS'; payload: FinalStatus }
  | { type: 'MOVE_TO_STEP'; payload: number }
  | { type: 'RESET_WORKFLOW' }
  | { type: 'SET_DEMO_MODE'; payload: boolean };

const initialWorkflow: QAWorkflow = {
  id: `workflow-${Date.now()}`,
  steps: qaWorkflowSteps.map((step, idx) => ({
    id: step.id,
    name: step.name,
    description: step.description,
    status: 'not-started' as const,
    approved: false,
  })) as WorkflowStep[],
  currentStep: 1,
  finalStatus: null,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  demoMode: false,
};

function workflowReducer(state: QAWorkflow, action: WorkflowAction): QAWorkflow {
  switch (action.type) {
    case 'INITIALIZE_WORKFLOW':
      return {
        ...initialWorkflow,
        id: `workflow-${Date.now()}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

    case 'SET_USER_STORY':
      return {
        ...state,
        userStory: action.payload,
        steps: state.steps.map(step =>
          step.id === 1
            ? { ...step, status: 'completed' as const, approved: false }
            : step
        ),
        updatedAt: new Date().toISOString(),
      };

    case 'APPROVE_STEP': {
      const stepIdx = action.payload - 1;
      const newSteps = [...state.steps];
      newSteps[stepIdx] = {
        ...newSteps[stepIdx],
        status: 'completed' as const,
        approved: true,
        timestamp: new Date().toISOString(),
      };
      
      if (stepIdx + 1 < newSteps.length) {
        newSteps[stepIdx + 1] = {
          ...newSteps[stepIdx + 1],
          status: 'in-progress' as const,
        };
      }

      return {
        ...state,
        steps: newSteps,
        currentStep: Math.min(action.payload + 1, state.steps.length),
        updatedAt: new Date().toISOString(),
      };
    }

    case 'REJECT_STEP': {
      const stepIdx = action.payload - 1;
      return {
        ...state,
        steps: state.steps.map((step, idx) =>
          idx === stepIdx
            ? { ...step, status: 'blocked' as const, feedback: action.feedback }
            : step
        ),
        updatedAt: new Date().toISOString(),
      };
    }

    case 'REQUEST_CHANGES': {
      const stepIdx = action.payload - 1;
      return {
        ...state,
        steps: state.steps.map((step, idx) =>
          idx === stepIdx
            ? { ...step, status: 'waiting-for-approval' as const, feedback: action.feedback }
            : step
        ),
        updatedAt: new Date().toISOString(),
      };
    }

    case 'SET_TEST_PLAN':
      return {
        ...state,
        testPlan: action.payload,
        updatedAt: new Date().toISOString(),
      };

    case 'SET_EXPLORATORY_RESULTS':
      return {
        ...state,
        exploratoryResults: action.payload,
        updatedAt: new Date().toISOString(),
      };

    case 'SET_AUTOMATION_TESTS':
      return {
        ...state,
        automationTests: action.payload,
        updatedAt: new Date().toISOString(),
      };

    case 'SET_EXECUTION_RESULTS':
      return {
        ...state,
        executionResults: action.payload,
        updatedAt: new Date().toISOString(),
      };

    case 'SET_HEALING_REPORTS':
      return {
        ...state,
        healingReports: action.payload,
        updatedAt: new Date().toISOString(),
      };

    case 'SET_TEST_REPORT':
      return {
        ...state,
        testReport: action.payload,
        updatedAt: new Date().toISOString(),
      };

    case 'SET_FINAL_STATUS':
      return {
        ...state,
        finalStatus: action.payload,
        updatedAt: new Date().toISOString(),
      };

    case 'MOVE_TO_STEP': {
      return {
        ...state,
        currentStep: action.payload,
        steps: state.steps.map((step, idx) =>
          idx === action.payload - 1
            ? { ...step, status: 'in-progress' as const }
            : step
        ),
        updatedAt: new Date().toISOString(),
      };
    }

    case 'RESET_WORKFLOW':
      return initialWorkflow;

    case 'SET_DEMO_MODE':
      return {
        ...state,
        demoMode: action.payload,
      };

    default:
      return state;
  }
}

export function useQAWorkflow() {
  const [workflow, dispatch] = useReducer(workflowReducer, initialWorkflow);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [requestingChanges, setRequestingChanges] = useState(false);
  const [changesFeedback, setChangesFeedback] = useState('');

  const service = new MockQAWorkflowService();

  const initializeWorkflow = useCallback(() => {
    dispatch({ type: 'INITIALIZE_WORKFLOW' });
    setError(null);
  }, []);

  const uploadUserStory = useCallback(async (content: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const userStory = await service.analyzeUserStory(content);
      dispatch({ type: 'SET_USER_STORY', payload: userStory });
      return userStory;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to analyze user story';
      setError(errorMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [service]);

  const approveStep = useCallback((stepId: number) => {
    dispatch({ type: 'APPROVE_STEP', payload: stepId });
    setRequestingChanges(false);
    setChangesFeedback('');
  }, []);

  const rejectStep = useCallback((stepId: number, feedback: string) => {
    dispatch({ type: 'REJECT_STEP', payload: stepId, feedback });
    setRequestingChanges(false);
    setChangesFeedback('');
  }, []);

  const requestChanges = useCallback((stepId: number, feedback: string) => {
    dispatch({ type: 'REQUEST_CHANGES', payload: stepId, feedback });
  }, []);

  const generateTestPlan = useCallback(async () => {
    if (!workflow.userStory) {
      setError('User story not set');
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const testPlan = await service.generateTestPlan(workflow.userStory);
      dispatch({ type: 'SET_TEST_PLAN', payload: testPlan });
      return testPlan;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to generate test plan';
      setError(errorMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [workflow.userStory, service]);

  const generateAutomation = useCallback(async () => {
    if (!workflow.testPlan) {
      setError('Test plan not set');
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const tests = await service.generateAutomationScripts(workflow.testPlan);
      dispatch({ type: 'SET_AUTOMATION_TESTS', payload: tests });
      return tests;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to generate automation scripts';
      setError(errorMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [workflow.testPlan, service]);

  const executeTests = useCallback(async () => {
    if (!workflow.automationTests || workflow.automationTests.length === 0) {
      setError('No automation tests available');
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const results = await service.executeTests(workflow.automationTests);
      dispatch({ type: 'SET_EXECUTION_RESULTS', payload: results });
      return results;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to execute tests';
      setError(errorMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [workflow.automationTests, service]);

  const healFailures = useCallback(async () => {
    if (!workflow.executionResults || workflow.executionResults.length === 0) {
      setError('No execution results');
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const failedTests = workflow.executionResults.filter(r => r.status === 'failed');
      const healingReports = await Promise.all(
        failedTests.map(result => service.analyzeFailure(result))
      );
      dispatch({ type: 'SET_HEALING_REPORTS', payload: healingReports });
      return healingReports;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to heal tests';
      setError(errorMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [workflow.executionResults, service]);

  const generateTestReport = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const report = await service.generateTestReport(workflow);
      dispatch({ type: 'SET_TEST_REPORT', payload: report });
      dispatch({ type: 'SET_FINAL_STATUS', payload: report.overallQAStatus });
      return report;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to generate test report';
      setError(errorMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [workflow, service]);

  const loadDemoData = useCallback(() => {
    dispatch({ type: 'SET_DEMO_MODE', payload: true });
    dispatch({ type: 'SET_USER_STORY', payload: demoWorkflowData.userStory as UserStory });
    dispatch({ type: 'SET_TEST_PLAN', payload: demoWorkflowData.testPlan as TestPlan });
    dispatch({ type: 'APPROVE_STEP', payload: 1 });
  }, []);

  const resetWorkflow = useCallback(() => {
    dispatch({ type: 'RESET_WORKFLOW' });
    setError(null);
    setRequestingChanges(false);
    setChangesFeedback('');
  }, []);

  return {
    workflow,
    isLoading,
    error,
    requestingChanges,
    changesFeedback,
    setRequestingChanges,
    setChangesFeedback,
    initializeWorkflow,
    uploadUserStory,
    approveStep,
    rejectStep,
    requestChanges,
    generateTestPlan,
    generateAutomation,
    executeTests,
    healFailures,
    generateTestReport,
    loadDemoData,
    resetWorkflow,
  };
}
