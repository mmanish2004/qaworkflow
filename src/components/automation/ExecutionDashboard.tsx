import { AutomationTest, TestExecutionResult } from '../../types/qa';
import '../../styles/components.css';

interface AutomationExecutionProps {
  tests: AutomationTest[];
  results: TestExecutionResult[];
  isLoading: boolean;
  onExecuteTests: () => void;
}

export function AutomationExecution({
  tests,
  results,
  isLoading,
  onExecuteTests,
}: AutomationExecutionProps) {
  const stats = {
    total: tests.length,
    passed: results.filter(r => r.status === 'passed').length,
    failed: results.filter(r => r.status === 'failed').length,
    blocked: results.filter(r => r.status === 'blocked').length,
  };

  const passRate = stats.total > 0 ? Math.round((stats.passed / stats.total) * 100) : 0;

  return (
    <div className="automation-execution">
      <div className="execution-header">
        <h2>⚙️ Automation Execution Dashboard</h2>
        <button
          className="btn btn-primary"
          onClick={onExecuteTests}
          disabled={isLoading || tests.length === 0}
        >
          {isLoading ? '⏳ Executing...' : '▶️ Execute Tests'}
        </button>
      </div>

      <div className="execution-stats-grid">
        <div className="stat-card total">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Total Tests</span>
        </div>
        <div className="stat-card passed">
          <span className="stat-value">{stats.passed}</span>
          <span className="stat-label">Passed</span>
        </div>
        <div className="stat-card failed">
          <span className="stat-value">{stats.failed}</span>
          <span className="stat-label">Failed</span>
        </div>
        <div className="stat-card blocked">
          <span className="stat-value">{stats.blocked}</span>
          <span className="stat-label">Blocked</span>
        </div>
      </div>

      <div className="pass-rate-section">
        <h3>Pass Rate</h3>
        <div className="pass-rate-bar">
          <div
            className="pass-rate-fill"
            style={{
              width: `${passRate}%`,
              backgroundColor: passRate >= 80 ? '#10b981' : passRate >= 50 ? '#f59e0b' : '#ef4444',
            }}
          />
        </div>
        <span className={`pass-rate-text ${passRate >= 80 ? 'good' : passRate >= 50 ? 'warning' : 'poor'}`}>
          {passRate}%
        </span>
      </div>

      {results.length > 0 && (
        <div className="results-section">
          <h3>Test Results</h3>
          <div className="results-table">
            <table>
              <thead>
                <tr>
                  <th>Test ID</th>
                  <th>Test Name</th>
                  <th>Status</th>
                  <th>Duration</th>
                  <th>Error/Details</th>
                </tr>
              </thead>
              <tbody>
                {results.map(result => (
                  <tr key={result.testId} className={`status-${result.status}`}>
                    <td className="test-id">{result.testId}</td>
                    <td className="test-name">{result.testName}</td>
                    <td>
                      <span className={`status-badge ${result.status}`}>
                        {result.status === 'passed'
                          ? '✓ Passed'
                          : result.status === 'failed'
                          ? '✗ Failed'
                          : result.status === 'blocked'
                          ? '⛔ Blocked'
                          : '⊘ Skipped'}
                      </span>
                    </td>
                    <td className="duration">
                      {result.duration ? `${result.duration}ms` : '-'}
                    </td>
                    <td className="error-details">{result.error || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tests.length > 0 && results.length === 0 && (
        <div className="empty-state-box">
          <p>✓ {tests.length} test scripts ready for execution</p>
          <p>Click "Execute Tests" to run all tests</p>
        </div>
      )}

      {tests.length === 0 && (
        <div className="empty-state">
          No automation tests available. Generate tests in the previous step.
        </div>
      )}
    </div>
  );
}
