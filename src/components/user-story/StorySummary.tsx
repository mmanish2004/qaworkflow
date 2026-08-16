import { UserStory } from '../../types/qa';
import '../../styles/components.css';

interface StorySummaryProps {
  story: UserStory;
}

export function StorySummary({ story }: StorySummaryProps) {
  return (
    <div className="story-summary">
      <div className="summary-header">
        <h2>{story.title}</h2>
        <div className="summary-meta">
          <span className="meta-item">
            <strong>File:</strong> {story.fileName}
          </span>
          {story.applicationUrl && (
            <span className="meta-item">
              <strong>URL:</strong>
              <a href={story.applicationUrl} target="_blank" rel="noopener noreferrer">
                {story.applicationUrl}
              </a>
            </span>
          )}
        </div>
      </div>

      {story.description && (
        <div className="summary-section">
          <h3>📋 Description</h3>
          <p>{story.description}</p>
        </div>
      )}

      {story.summary && (
        <div className="summary-section">
          <h3>📝 Summary</h3>
          <p>{story.summary}</p>
        </div>
      )}

      {story.testCredentialsRef && (
        <div className="summary-section credentials-info">
          <h3>🔐 Test Credentials</h3>
          <div className="credentials-box">
            <p>
              📂 Source: <code>{story.testCredentialsRef}</code>
            </p>
            <p className="security-note">
              ✅ <em>Credentials are securely stored separately and not exposed in this application.</em>
            </p>
          </div>
        </div>
      )}

      {story.businessRules && story.businessRules.length > 0 && (
        <div className="summary-section">
          <h3>📌 Business Rules</h3>
          <ul className="rules-list">
            {story.businessRules.map((rule, idx) => (
              <li key={idx}>{rule}</li>
            ))}
          </ul>
        </div>
      )}

      {story.technicalNotes && story.technicalNotes.length > 0 && (
        <div className="summary-section">
          <h3>⚙️ Technical Notes</h3>
          <ul className="rules-list">
            {story.technicalNotes.map((note, idx) => (
              <li key={idx}>{note}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
