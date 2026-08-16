import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import '../../styles/layout.css';
export function Header({ workflowId, demoMode }) {
    return (_jsxs("header", { className: "qa-header", children: [_jsxs("div", { className: "header-left", children: [_jsx("h1", { className: "header-title", children: "\uD83E\uDDEA QA Workflow Dashboard" }), _jsx("p", { className: "header-subtitle", children: "End-to-End QA Automation & Testing" })] }), _jsxs("div", { className: "header-right", children: [_jsxs("div", { className: "workflow-info", children: [_jsx("span", { className: "info-label", children: "Workflow ID:" }), _jsx("code", { className: "info-value", children: workflowId.slice(-8) })] }), demoMode && (_jsx("span", { className: "demo-badge", children: "DEMO MODE" }))] })] }));
}
