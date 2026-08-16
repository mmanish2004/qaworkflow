import { WorkflowStep } from '../../types/qa';
import { StatusBadge } from '../workflow/StatusBadge';
import '../../styles/layout.css';

interface SidebarProps {
  steps: WorkflowStep[];
  currentStep: number;
  onStepClick: (stepId: number) => void;
}

export function Sidebar({ steps, currentStep, onStepClick }: SidebarProps) {
  return (
    <aside className="qa-sidebar">
      <nav className="workflow-nav">
        <h2 className="nav-title">Workflow Steps</h2>
        <ul className="steps-list">
          {steps.map(step => (
            <li
              key={step.id}
              className={`step-item ${currentStep === step.id ? 'active' : ''} ${step.status}`}
              onClick={() => onStepClick(step.id)}
            >
              <div className="step-indicator">
                <span className="step-number">{step.id}</span>
                {step.approved && <span className="step-checkmark">✓</span>}
              </div>
              <div className="step-content">
                <p className="step-name">{step.name}</p>
                <StatusBadge status={step.status} size="sm" />
              </div>
            </li>
          ))}
        </ul>
      </nav>
      <div className="sidebar-footer">
        <p className="workflow-hint">
          👉 Complete each step and wait for approval before proceeding
        </p>
      </div>
    </aside>
  );
}
