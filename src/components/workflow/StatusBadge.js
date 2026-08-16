import { jsx as _jsx } from "react/jsx-runtime";
import '../../styles/components.css';
const statusLabels = {
    'not-started': '○ Not Started',
    'in-progress': '⏳ In Progress',
    'waiting-for-approval': '👤 Waiting',
    'completed': '✓ Completed',
    'blocked': '⛔ Blocked',
};
const statusColors = {
    'not-started': 'status-gray',
    'in-progress': 'status-blue',
    'waiting-for-approval': 'status-orange',
    'completed': 'status-green',
    'blocked': 'status-red',
};
export function StatusBadge({ status, size = 'md' }) {
    return (_jsx("span", { className: `status-badge ${statusColors[status]} status-${size}`, children: statusLabels[status] }));
}
