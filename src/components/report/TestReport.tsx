import { useState } from 'react';
import { TestReport } from '../../types/qa';
import '../../styles/components.css';

interface TestReportProps {
  report: TestReport | undefined;
  isLoading: boolean;
  onGenerateReport: () => void;
}

export function TestReportComponent({
  report,
  isLoading,
  onGenerateReport,
}: TestReportProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>('summary');

  if (isLoading) {
    return <div className="loading">⏳ Generating comprehensive test report...</div>;
  }

  if (!report) {
    return (
      <div className="empty-state">
        <p>No test report available</p>
        <button className="btn btn-primary" onClick={onGenerateReport}>
          📊 Generate Test Report
        </button>
      </div>
    );
  }

  const overallStatus = report.overallQAStatus;
  const statusEmoji = {
    'PASS': '🟢',
    'PASS_WITH_RISKS': '🟡',
    'FAIL': '🔴',
    'BLOCKED': '⚪',
  };

  return (
    <div className="test-report">
      <div className="report-header">
        <h2>📊 Final QA Test Report</h2>
        <p className="generated-at">
          Generated: {new Date(report.generatedAt).toLocaleString()}
        </p>
      </div>

      <div className={`overall-status status-${overallStatus?.toLowerCase()}`}>
        <h2>{statusEmoji[overallStatus as keyof typeof statusEmoji] || '⚪'} {overallStatus}</h2>
        <p>Overall QA Status & Release Readiness</p>
      </div>

      <div className="report-sections">
        {/* Executive Summary */}
        <div className="report-section">
          <div
            className="section-header"
            onClick={() => setExpandedSection(expandedSection === 'summary' ? null : 'summary')}
          >
            <h3>📈 Executive Summary</h3>
            <span className="expand-icon">{expandedSection === 'summary' ? '▼' : '▶'}</span>
          </div>
          {expandedSection === 'summary' && (
            <div className="section-content">
              <div className="summary-grid">
                <div className="summary-item">
                  <span className="label">Total Planned</span>
                  <span className="value">{report.executiveSummary.totalPlanned}</span>
                </div>
                <div className="summary-item">
                  <span className="label">Total Executed</span>
                  <span className="value">{report.executiveSummary.totalExecuted}</span>
                </div>
                <div className="summary-item passed">
                  <span className="label">Passed</span>
                  <span className="value">{report.executiveSummary.passed}</span>
                </div>
                <div className="summary-item failed">
                  <span className="label">Failed</span>
                  <span className="value">{report.executiveSummary.failed}</span>
                </div>
                <div className="summary-item blocked">
                  <span className="label">Blocked</span>
                  <span className="value">{report.executiveSummary.blocked}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Manual Testing */}
        <div className="report-section">
          <div
            className="section-header"
            onClick={() => setExpandedSection(expandedSection === 'manual' ? null : 'manual')}
          >
            <h3>👤 Manual Testing Results</h3>
            <span className="expand-icon">{expandedSection === 'manual' ? '▼' : '▶'}</span>
          </div>
          {expandedSection === 'manual' && (
            <div className="section-content">
              <div className="result-grid">
                <div className="result-item">
                  <span className="label">Total Tests</span>
                  <span className="value">{report.manualTestingResults.totalTests}</span>
                </div>
                <div className="result-item passed">
                  <span className="label">Passed</span>
                  <span className="value">{report.manualTestingResults.passed}</span>
                </div>
                <div className="result-item failed">
                  <span className="label">Failed</span>
                  <span className="value">{report.manualTestingResults.failed}</span>
                </div>
                <div className="result-item blocked">
                  <span className="label">Blocked</span>
                  <span className="value">{report.manualTestingResults.blocked}</span>
                </div>
              </div>
              {report.manualTestingResults.observations.length > 0 && (
                <div className="observations">
                  <h4>Key Observations</h4>
                  <ul>
                    {report.manualTestingResults.observations.map((obs, idx) => (
                      <li key={idx}>{obs}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Automated Testing */}
        <div className="report-section">
          <div
            className="section-header"
            onClick={() => setExpandedSection(expandedSection === 'automated' ? null : 'automated')}
          >
            <h3>🤖 Automated Testing Results</h3>
            <span className="expand-icon">{expandedSection === 'automated' ? '▼' : '▶'}</span>
          </div>
          {expandedSection === 'automated' && (
            <div className="section-content">
              <div className="phase">
                <h4>Initial Execution</h4>
                <div className="phase-grid">
                  <div className="phase-item">
                    <span className="label">Total</span>
                    <span className="value">{report.automatedTestingResults.totalTests}</span>
                  </div>
                  <div className="phase-item passed">
                    <span className="label">Passed</span>
                    <span className="value">{report.automatedTestingResults.initialPass}</span>
                  </div>
                  <div className="phase-item failed">
                    <span className="label">Failed</span>
                    <span className="value">{report.automatedTestingResults.initialFail}</span>
                  </div>
                  <div className="phase-item blocked">
                    <span className="label">Blocked</span>
                    <span className="value">{report.automatedTestingResults.initialBlocked}</span>
                  </div>
                </div>
              </div>

              {report.automatedTestingResults.healingActivities.length > 0 && (
                <div className="phase">
                  <h4>🩹 Healing Activities</h4>
                  <ul>
                    {report.automatedTestingResults.healingActivities.map((activity, idx) => (
                      <li key={idx}>{activity}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="phase">
                <h4>Final Results (Post-Healing)</h4>
                <div className="phase-grid">
                  <div className="phase-item passed">
                    <span className="label">Passed</span>
                    <span className="value">{report.automatedTestingResults.finalPass}</span>
                  </div>
                  <div className="phase-item failed">
                    <span className="label">Failed</span>
                    <span className="value">{report.automatedTestingResults.finalFail}</span>
                  </div>
                  <div className="phase-item blocked">
                    <span className="label">Blocked</span>
                    <span className="value">{report.automatedTestingResults.finalBlocked}</span>
                  </div>
                </div>
              </div>

              {report.automatedTestingResults.suiteResults.length > 0 && (
                <div className="phase">
                  <h4>Test Suite Breakdown</h4>
                  <table className="suite-table">
                    <thead>
                      <tr>
                        <th>Suite</th>
                        <th>Total</th>
                        <th>Passed</th>
                        <th>Failed</th>
                        <th>Blocked</th>
                      </tr>
                    </thead>
                    <tbody>
                      {report.automatedTestingResults.suiteResults.map((suite, idx) => (
                        <tr key={idx}>
                          <td>{suite.suiteName}</td>
                          <td>{suite.totalTests}</td>
                          <td className="passed">{suite.passed}</td>
                          <td className="failed">{suite.failed}</td>
                          <td className="blocked">{suite.blocked}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Defects */}
        {report.defects.length > 0 && (
          <div className="report-section">
            <div
              className="section-header"
              onClick={() => setExpandedSection(expandedSection === 'defects' ? null : 'defects')}
            >
              <h3>🐛 Defects Log ({report.defects.length})</h3>
              <span className="expand-icon">{expandedSection === 'defects' ? '▼' : '▶'}</span>
            </div>
            {expandedSection === 'defects' && (
              <div className="section-content">
                <table className="defects-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Severity</th>
                      <th>Title</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {report.defects.map(defect => (
                      <tr key={defect.id} className={`severity-${defect.severity}`}>
                        <td className="id">{defect.id}</td>
                        <td>
                          <span className={`severity-badge ${defect.severity}`}>
                            {defect.severity.toUpperCase()}
                          </span>
                        </td>
                        <td className="title">{defect.title}</td>
                        <td className="description">{defect.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* AC Coverage */}
        <div className="report-section">
          <div
            className="section-header"
            onClick={() => setExpandedSection(expandedSection === 'coverage' ? null : 'coverage')}
          >
            <h3>✓ Acceptance Criteria Coverage</h3>
            <span className="expand-icon">{expandedSection === 'coverage' ? '▼' : '▶'}</span>
          </div>
          {expandedSection === 'coverage' && (
            <div className="section-content">
              <div className="coverage-table">
                <table>
                  <thead>
                    <tr>
                      <th>Criteria</th>
                      <th>Manual</th>
                      <th>Automated</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {report.acceptanceCriteriaCoverage.map((ac, idx) => (
                      <tr key={idx} className={`status-${ac.status}`}>
                        <td>{ac.criteria}</td>
                        <td>{ac.manual ? '✓' : '✗'}</td>
                        <td>{ac.automated ? '✓' : '✗'}</td>
                        <td>
                          <span className={`badge status-${ac.status}`}>
                            {ac.status === 'covered' ? '✓ Covered' : ac.status === 'partial' ? '⚠ Partial' : '✗ Uncovered'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Recommendations */}
        {report.recommendations.length > 0 && (
          <div className="report-section">
            <div
              className="section-header"
              onClick={() => setExpandedSection(expandedSection === 'recommendations' ? null : 'recommendations')}
            >
              <h3>💡 Recommendations</h3>
              <span className="expand-icon">{expandedSection === 'recommendations' ? '▼' : '▶'}</span>
            </div>
            {expandedSection === 'recommendations' && (
              <div className="section-content">
                <ul className="recommendations-list">
                  {report.recommendations.map((rec, idx) => (
                    <li key={idx}>{rec}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
