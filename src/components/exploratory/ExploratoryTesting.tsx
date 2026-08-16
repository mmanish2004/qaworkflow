import { useState } from 'react';
import { TestPlan, ExploratoryTest } from '../../types/qa';
import '../../styles/components.css';

interface ExploratoryTestingProps {
  testPlan: TestPlan | undefined;
  results: ExploratoryTest[];
  onUpdateResult: (scenarioId: string, result: Partial<ExploratoryTest>) => void;
  isLoading: boolean;
}

export function ExploratoryTesting({
  testPlan,
  results,
  onUpdateResult,
  isLoading,
}: ExploratoryTestingProps) {
  const [expandedScenario, setExpandedScenario] = useState<string | null>(null);

  if (!testPlan) {
    return <div className="empty-state">Please create a test plan first</div>;
  }

  const scenarios = testPlan.scenarios;
  const statusCounts = {
    passed: results.filter(r => r.status === 'passed').length,
    failed: results.filter(r => r.status === 'failed').length,
    blocked: results.filter(r => r.status === 'blocked').length,
    notExecuted: scenarios.length - results.length,
  };

  return (
    <div className="exploratory-testing">
      <div className="testing-header">
        <h2>🔍 Exploratory Testing Execution</h2>
        <div className="execution-stats">
          <div className="stat passed">
            <span className="count">{statusCounts.passed}</span>
            <span className="label">Passed</span>
          </div>
          <div className="stat failed">
            <span className="count">{statusCounts.failed}</span>
            <span className="label">Failed</span>
          </div>
          <div className="stat blocked">
            <span className="count">{statusCounts.blocked}</span>
            <span className="label">Blocked</span>
          </div>
          <div className="stat pending">
            <span className="count">{statusCounts.notExecuted}</span>
            <span className="label">Not Executed</span>
          </div>
        </div>
      </div>

      <div className="scenarios-list">
        {scenarios.map(scenario => {
          const result = results.find(r => r.scenarioId === scenario.id);
          const isExpanded = expandedScenario === scenario.id;

          return (
            <div
              key={scenario.id}
              className={`scenario-card ${result?.status || 'pending'}`}
            >
              <div
                className="scenario-header"
                onClick={() => setExpandedScenario(isExpanded ? null : scenario.id)}
              >
                <div className="scenario-title">
                  <span className="scenario-id">{scenario.id}</span>
                  <h3>{scenario.name}</h3>
                </div>
                <div className="scenario-status">
                  {result ? (
                    <span className={`status-badge ${result.status}`}>
                      {result.status === 'passed'
                        ? '✓ Passed'
                        : result.status === 'failed'
                        ? '✗ Failed'
                        : '⛔ Blocked'}
                    </span>
                  ) : (
                    <span className="status-badge pending">⭕ Not Executed</span>
                  )}
                </div>
              </div>

              {isExpanded && (
                <div className="scenario-details">
                  <div className="detail-section">
                    <h4>Expected Result</h4>
                    <p>{scenario.expectedResult}</p>
                  </div>

                  <div className="detail-section">
                    <h4>Steps</h4>
                    <ol>
                      {scenario.steps.map((step, idx) => (
                        <li key={idx}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="detail-section">
                    <h4>Actual Result</h4>
                    <textarea
                      placeholder="Enter actual result..."
                      value={result?.actualResult || ''}
                      onChange={e =>
                        onUpdateResult(scenario.id, { actualResult: e.target.value })
                      }
                      disabled={isLoading}
                    />
                  </div>

                  <div className="detail-section">
                    <h4>Test Result</h4>
                    <div className="radio-group">
                      <label>
                        <input
                          type="radio"
                          name={`status-${scenario.id}`}
                          value="passed"
                          checked={result?.status === 'passed'}
                          onChange={() =>
                            onUpdateResult(scenario.id, { status: 'passed' })
                          }
                          disabled={isLoading}
                        />
                        ✓ Passed
                      </label>
                      <label>
                        <input
                          type="radio"
                          name={`status-${scenario.id}`}
                          value="failed"
                          checked={result?.status === 'failed'}
                          onChange={() =>
                            onUpdateResult(scenario.id, { status: 'failed' })
                          }
                          disabled={isLoading}
                        />
                        ✗ Failed
                      </label>
                      <label>
                        <input
                          type="radio"
                          name={`status-${scenario.id}`}
                          value="blocked"
                          checked={result?.status === 'blocked'}
                          onChange={() =>
                            onUpdateResult(scenario.id, { status: 'blocked' })
                          }
                          disabled={isLoading}
                        />
                        ⛔ Blocked
                      </label>
                    </div>
                  </div>

                  <div className="detail-section">
                    <h4>Observations / Notes</h4>
                    <textarea
                      placeholder="Add any observations, UI inconsistencies, or bugs found..."
                      value={result?.observations || ''}
                      onChange={e =>
                        onUpdateResult(scenario.id, { observations: e.target.value })
                      }
                      disabled={isLoading}
                      rows={4}
                    />
                  </div>

                  <div className="detail-section">
                    <h4>📸 Evidence</h4>
                    <p className="hint">Screenshots and evidence can be attached here</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="testing-summary">
        <h3>Summary</h3>
        <p>
          Executed: <strong>{results.length}</strong> / {scenarios.length} scenarios
        </p>
        <p>
          Pass Rate: <strong>{scenarios.length > 0 ? Math.round((statusCounts.passed / results.length) * 100) : 0}%</strong>
        </p>
      </div>
    </div>
  );
}
