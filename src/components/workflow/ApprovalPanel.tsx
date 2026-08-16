import { useState } from 'react';
import { ApprovalPanelProps } from '../../types/qa';
import '../../styles/components.css';

export function ApprovalPanel({
  onApprove,
  onReject,
  onRequestChanges,
  isLoading,
}: ApprovalPanelProps) {
  const [showChangesInput, setShowChangesInput] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleRequestChanges = () => {
    if (onRequestChanges && feedback.trim()) {
      onRequestChanges();
      setFeedback('');
      setShowChangesInput(false);
    }
  };

  return (
    <div className="approval-panel">
      <div className="approval-header">
        <h3>👤 Human Review Checkpoint</h3>
        <p>Review the step output and decide whether to proceed</p>
      </div>

      {!showChangesInput ? (
        <div className="approval-buttons">
          <button
            className="btn btn-primary"
            onClick={onApprove}
            disabled={isLoading}
          >
            {isLoading ? '⏳ Processing...' : '✓ Approve & Continue'}
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => setShowChangesInput(true)}
            disabled={isLoading}
          >
            📝 Request Changes
          </button>
          <button
            className="btn btn-danger"
            onClick={() => onReject()}
            disabled={isLoading}
          >
            ⛔ Block Workflow
          </button>
        </div>
      ) : (
        <div className="changes-input">
          <label htmlFor="feedback">What needs to be changed?</label>
          <textarea
            id="feedback"
            value={feedback}
            onChange={e => setFeedback(e.target.value)}
            placeholder="Describe the changes needed..."
            rows={4}
          />
          <div className="changes-buttons">
            <button
              className="btn btn-secondary"
              onClick={() => {
                setFeedback('');
                setShowChangesInput(false);
              }}
            >
              Cancel
            </button>
            <button
              className="btn btn-primary"
              onClick={handleRequestChanges}
              disabled={!feedback.trim() || isLoading}
            >
              Submit Changes
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
