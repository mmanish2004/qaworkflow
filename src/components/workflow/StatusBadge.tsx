import { WorkflowStatus, StatusBadgeProps } from '../../types/qa';
import '../../styles/components.css';

const statusLabels: Record<WorkflowStatus, string> = {
  'not-started': '○ Not Started',
  'in-progress': '⏳ In Progress',
  'waiting-for-approval': '👤 Waiting',
  'completed': '✓ Completed',
  'blocked': '⛔ Blocked',
};

const statusColors: Record<WorkflowStatus, string> = {
  'not-started': 'status-gray',
  'in-progress': 'status-blue',
  'waiting-for-approval': 'status-orange',
  'completed': 'status-green',
  'blocked': 'status-red',
};

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  return (
    <span className={`status-badge ${statusColors[status]} status-${size}`}>
      {statusLabels[status]}
    </span>
  );
}
