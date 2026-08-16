import { useState } from 'react';
import { HealingReport } from '../../types/qa';
import { failureCategories } from '../../data/workflowDefinition';
import '../../styles/components.css';

interface HealingReportProps {
  reports: HealingReport[];
  isLoading: boolean;
  onHealFailures: () => void;
}

export function HealingReportComponent({ reports, isLoading, onHealFailures }: HealingReportProps) {
  const [expandedReport, setExpandedReport] = useState<string | null>(null);

  const successCount = reports.filter(r => r.recommendation === 'ready-to-merge').length;
  const needsReview = reports.filter(r => r.recommendation === 'needs-review').length;
  const doNotMerge = reports.filter(r => r.recommendation === 'do-not-merge').length;

  return (
    <div className="healing-report">
      <div className="healing-header">
        <h2>🩹 Test Healing & Diagnostic Report</h2>
        <button
          className="btn btn-primary"
          onClick={onHealFailures}
          disabled={isLoading || reports.length === 0}
        >
          {isLoading ? '⏳ Healing...' : '🔧 Analyze & Heal Failures'}
        </button>
      </div>

      {reports.length > 0 && (
        <div className="healing-summary">
          <div className="summary-card success">
            <span className="count">{successCount}</span>
            <span className="label">Ready to Merge</span>
          </div>
          <div className="summary-card warning">
            <span className="count">{needsReview}</span>
            <span className="label">Needs Review</span>
          </div>
          <div className="summary-card error">
            <span className="count">{doNotMerge}</span>
            <span className="label">Do Not Merge</span>
          </div>
        </div>
      )}

      <div className="guiding-principle-box">
        <h3>⚖️ Guiding Principle</h3>
        <blockquote>
          Your job is to be a rigorous, honest diagnostician — not a helpful assistant that makes tests pass.
          <br />
          <strong>When in doubt: report, don't ship.</strong>
        </blockquote>
      </div>

      <div className="healing-rules">
        <h3>🚫 Disallowed Changes</h3>
        <ul className="rules-list">
          <li>❌ Modifying test data to make a test pass</li>
          <li>❌ Deleting a test</li>
          <li>❌ Commenting out failing assertions</li>
          <li>❌ Adding try/catch to swallow assertion failures</li>
          <li>❌ Silently skipping a failed test</li>
          <li>❌ Weakening assertions just to obtain a pass</li>
        </ul>
      </div>

      {reports.length > 0 ? (
        <div className="reports-list">
          {reports.map(report => {
            const category = failureCategories[report.failureClassification as keyof typeof failureCategories];
            const isExpanded = expandedReport === report.testId;

            return (
              <div
                key={report.testId}
                className={`report-card ${report.recommendation}`}
              >
                <div
                  className="report-header"
                  onClick={() => setExpandedReport(isExpanded ? null : report.testId)}
                >
                  <div className="report-title">
                    <span className="category-badge">
                      {report.failureClassification}
                    </span>
                    <h3>{report.testName}</h3>
                  </div>
                  <div className="report-badges">
                    <span className={`badge category-${report.failureClassification}`}>
                      {category.label}
                    </span>
                    <span className={`badge recommendation-${report.recommendation}`}>
                      {report.recommendation === 'ready-to-merge'
                        ? '✓ Ready'
                        : report.recommendation === 'needs-review'
                        ? '👤 Review'
                        : '⛔ Block'}
                    </span>
                  </div>
                </div>

                {isExpanded && (
                  <div className="report-details">
                    <div className="detail-grid">
                      <div className="detail-box">
                        <h4>Failure Classification</h4>
                        <div className="detail-content">
                          <p>
                            <strong>{report.failureClassification}:</strong> {category.label}
                          </p>
                          <p className="description">{report.failureDescription}</p>
                        </div>
                      </div>

                      <div className="detail-box">
                        <h4>Root Cause</h4>
                        <p className="detail-content">{report.rootCause}</p>
                      </div>

                      <div className="detail-box">
                        <h4>Evidence Gathered</h4>
                        <ul className="evidence-list">
                          <li>✓ DOM Snapshot: {report.evidence.domSnapshot}</li>
                          <li>
                            {report.evidence.consoleErrors ? '⚠️' : '✓'} Console Errors:{' '}
                            {report.evidence.consoleErrors ? 'Yes' : 'No'}
                          </li>
                          <li>
                            {report.evidence.networkErrors ? '⚠️' : '✓'} Network Errors:{' '}
                            {report.evidence.networkErrors ? 'Yes' : 'No'}
                          </li>
                        </ul>
                      </div>

                      <div className="detail-box">
                        <h4>Fix Applied</h4>
                        <pre className="code-block">{report.fixApplied}</pre>
                      </div>

                      <div className="detail-box">
                        <h4>Intent Preservation Check</h4>
                        <div className="preservation-check">
                          <p>
                            <strong>Original Assertion:</strong>
                            <code>{report.intentPreservation.originalAssertion}</code>
                          </p>
                          <p>
                            <strong>New Assertion:</strong>
                            <code>{report.intentPreservation.newAssertion}</code>
                          </p>
                          <ul className="check-list">
                            <li>
                              Assertion Intent Changed:{' '}
                              <strong>
                                {report.intentPreservation.assertionIntentChanged ? '⚠️ YES' : '✓ NO'}
                              </strong>
                            </li>
                            <li>
                              Assertion Softened:{' '}
                              <strong>
                                {report.intentPreservation.assertionSoftened ? '⚠️ YES' : '✓ NO'}
                              </strong>
                            </li>
                            <li>
                              Test Skipped:{' '}
                              <strong>
                                {report.intentPreservation.testSkipped ? '⚠️ YES' : '✓ NO'}
                              </strong>
                            </li>
                            <li>
                              Timeout Increased:{' '}
                              <strong>
                                {report.intentPreservation.timeoutIncreased ? '⚠️ YES' : '✓ NO'}
                              </strong>
                            </li>
                          </ul>
                        </div>
                      </div>

                      <div className="detail-box">
                        <h4>Verification Results</h4>
                        <div className="verification">
                          <p>
                            Run 1: <strong className={report.verificationResults.run1}>{report.verificationResults.run1.toUpperCase()}</strong>
                          </p>
                          <p>
                            Run 2: <strong className={report.verificationResults.run2}>{report.verificationResults.run2.toUpperCase()}</strong>
                          </p>
                        </div>
                      </div>

                      <div className="detail-box">
                        <h4>Files Modified</h4>
                        <ul className="files-list">
                          {report.filesModified.map((file, idx) => (
                            <li key={idx}>
                              <code>{file.path}</code>
                              <p className="change">{file.change}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="recommendation-box">
                      <h4>Recommendation: {report.recommendation.toUpperCase()}</h4>
                      <p>
                        {report.recommendation === 'ready-to-merge'
                          ? '✓ This fix is clean and ready for merge'
                          : report.recommendation === 'needs-review'
                          ? '👤 This fix needs human review before merging'
                          : '⛔ This is a real bug, not a test issue. Do not merge this fix.'}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          No healing reports available yet. Execute tests first to identify failures.
        </div>
      )}
    </div>
  );
}
