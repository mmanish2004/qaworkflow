import { TestPlan } from '../../types/qa';
import '../../styles/components.css';

interface TestPlanProps {
  testPlan: TestPlan | undefined;
  isLoading: boolean;
}

export function TestPlanComponent({ testPlan, isLoading }: TestPlanProps) {
  if (isLoading) {
    return <div className="loading">⏳ Generating test plan...</div>;
  }

  if (!testPlan) {
    return <div className="empty-state">No test plan available</div>;
  }

  return (
    <div className="test-plan">
      <div className="plan-header">
        <h2>{testPlan.title}</h2>
        <p>{testPlan.description}</p>
      </div>

      <div className="coverage-matrix">
        <h3>📊 Acceptance Criteria Coverage</h3>
        <div className="coverage-grid">
          {testPlan.coverageMatrix.map(entry => (
            <div key={entry.acId} className="coverage-item">
              <div className="coverage-header">
                <span className="ac-id">{entry.acId}</span>
                <span className={`coverage-badge ${entry.isCovered ? 'covered' : 'uncovered'}`}>
                  {entry.coverage}%
                </span>
              </div>
              <p className="ac-title">{entry.acTitle}</p>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${entry.coverage}%` }}
                />
              </div>
              <span className="scenario-count">
                {entry.scenarioCount} scenario{entry.scenarioCount !== 1 ? 's' : ''}
              </span>
            </div>
          ))}
        </div>
        {testPlan.coverageMatrix.some(c => !c.isCovered) && (
          <div className="warning-box">
            <p>⚠️ Some acceptance criteria are not fully covered. Please add more scenarios.</p>
          </div>
        )}
      </div>

      <div className="scenarios-section">
        <h3>🧪 Test Scenarios ({testPlan.totalScenarios})</h3>
        <div className="scenarios-table">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Scenario</th>
                <th>Type</th>
                <th>Priority</th>
                <th>AC</th>
                <th>Expected Result</th>
              </tr>
            </thead>
            <tbody>
              {testPlan.scenarios.map(scenario => (
                <tr key={scenario.id} className={`type-${scenario.type}`}>
                  <td className="scenario-id">{scenario.id}</td>
                  <td className="scenario-name">{scenario.name}</td>
                  <td>
                    <span className={`badge type-${scenario.type}`}>
                      {scenario.type === 'positive'
                        ? '✓ Positive'
                        : scenario.type === 'negative'
                        ? '✗ Negative'
                        : scenario.type === 'edge-case'
                        ? '⚡ Edge'
                        : '📌 Boundary'}
                    </span>
                  </td>
                  <td>
                    <span className={`badge priority-${scenario.priority}`}>
                      {scenario.priority}
                    </span>
                  </td>
                  <td>{scenario.acceptanceCriteria.join(', ')}</td>
                  <td className="expected-result">{scenario.expectedResult}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="plan-summary">
        <div className="summary-stat">
          <span className="stat-label">Total Scenarios</span>
          <span className="stat-value">{testPlan.totalScenarios}</span>
        </div>
        <div className="summary-stat">
          <span className="stat-label">Positive Tests</span>
          <span className="stat-value">
            {testPlan.scenarios.filter(s => s.type === 'positive').length}
          </span>
        </div>
        <div className="summary-stat">
          <span className="stat-label">Negative Tests</span>
          <span className="stat-value">
            {testPlan.scenarios.filter(s => s.type === 'negative').length}
          </span>
        </div>
        <div className="summary-stat">
          <span className="stat-label">Coverage</span>
          <span className="stat-value">
            {testPlan.coverageMatrix.filter(c => c.isCovered).length}/
            {testPlan.coverageMatrix.length}
          </span>
        </div>
      </div>
    </div>
  );
}
