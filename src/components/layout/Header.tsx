import '../../styles/layout.css';

export interface HeaderProps {
  workflowId: string;
  demoMode: boolean;
}

export function Header({ workflowId, demoMode }: HeaderProps) {
  return (
    <header className="qa-header">
      <div className="header-left">
        <h1 className="header-title">🧪 QA Workflow Dashboard</h1>
        <p className="header-subtitle">End-to-End QA Automation & Testing</p>
      </div>
      <div className="header-right">
        <div className="workflow-info">
          <span className="info-label">Workflow ID:</span>
          <code className="info-value">{workflowId.slice(-8)}</code>
        </div>
        {demoMode && (
          <span className="demo-badge">DEMO MODE</span>
        )}
      </div>
    </header>
  );
}
