import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import '../../styles/components.css';
export function ApprovalPanel({ onApprove, onReject, onRequestChanges, isLoading, }) {
    const [showChangesInput, setShowChangesInput] = useState(false);
    const [feedback, setFeedback] = useState('');
    const handleRequestChanges = () => {
        if (onRequestChanges && feedback.trim()) {
            onRequestChanges();
            setFeedback('');
            setShowChangesInput(false);
        }
    };
    return (_jsxs("div", { className: "approval-panel", children: [_jsxs("div", { className: "approval-header", children: [_jsx("h3", { children: "\uD83D\uDC64 Human Review Checkpoint" }), _jsx("p", { children: "Review the step output and decide whether to proceed" })] }), !showChangesInput ? (_jsxs("div", { className: "approval-buttons", children: [_jsx("button", { className: "btn btn-primary", onClick: onApprove, disabled: isLoading, children: isLoading ? '⏳ Processing...' : '✓ Approve & Continue' }), _jsx("button", { className: "btn btn-secondary", onClick: () => setShowChangesInput(true), disabled: isLoading, children: "\uD83D\uDCDD Request Changes" }), _jsx("button", { className: "btn btn-danger", onClick: () => onReject(), disabled: isLoading, children: "\u26D4 Block Workflow" })] })) : (_jsxs("div", { className: "changes-input", children: [_jsx("label", { htmlFor: "feedback", children: "What needs to be changed?" }), _jsx("textarea", { id: "feedback", value: feedback, onChange: e => setFeedback(e.target.value), placeholder: "Describe the changes needed...", rows: 4 }), _jsxs("div", { className: "changes-buttons", children: [_jsx("button", { className: "btn btn-secondary", onClick: () => {
                                    setFeedback('');
                                    setShowChangesInput(false);
                                }, children: "Cancel" }), _jsx("button", { className: "btn btn-primary", onClick: handleRequestChanges, disabled: !feedback.trim() || isLoading, children: "Submit Changes" })] })] }))] }));
}
