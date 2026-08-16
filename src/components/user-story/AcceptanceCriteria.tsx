import { AcceptanceCriterion } from '../../types/qa';
import '../../styles/components.css';

interface AcceptanceCriteriaProps {
  criteria: AcceptanceCriterion[];
}

export function AcceptanceCriteria({ criteria }: AcceptanceCriteriaProps) {
  return (
    <div className="acceptance-criteria">
      <h2>✓ Acceptance Criteria</h2>
      <div className="criteria-count">
        <span className="count-badge">{criteria.length} Criteria Identified</span>
      </div>

      <div className="criteria-list">
        {criteria.map((criterion) => (
          <div key={criterion.id} className="criterion-card">
            <div className="criterion-header">
              <span className="criterion-id">{criterion.id}</span>
              <h3>{criterion.title}</h3>
            </div>
            <div className="criterion-body">
              <p className="criterion-description">{criterion.description}</p>
              {criterion.givenWhen && (
                <div className="criterion-bdd">
                  <p><strong>GIVEN/WHEN:</strong> {criterion.givenWhen}</p>
                </div>
              )}
              {criterion.thenExpected && (
                <div className="criterion-bdd">
                  <p><strong>THEN/EXPECTED:</strong> {criterion.thenExpected}</p>
                </div>
              )}
            </div>
            <div className="criterion-footer">
              <span className="traceability">✓ Traceable</span>
            </div>
          </div>
        ))}
      </div>

      <div className="criteria-summary">
        <div className="summary-row">
          <span className="label">Total Acceptance Criteria:</span>
          <strong>{criteria.length}</strong>
        </div>
        <div className="summary-row">
          <span className="label">Coverage Status:</span>
          <span className="status-green">✓ All Criteria Identified</span>
        </div>
      </div>
    </div>
  );
}
