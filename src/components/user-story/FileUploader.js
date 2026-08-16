import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useRef, useState } from 'react';
import '../../styles/components.css';
export function FileUploader({ onFileSelect, isLoading }) {
    const fileInputRef = useRef(null);
    const [dragActive, setDragActive] = useState(false);
    const handleFile = (file) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const content = e.target?.result;
            onFileSelect(content, file.name);
        };
        reader.readAsText(file);
    };
    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        }
        else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };
    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        const files = e.dataTransfer.files;
        if (files && files[0]) {
            handleFile(files[0]);
        }
    };
    const handleFileInput = (e) => {
        const files = e.currentTarget.files;
        if (files && files[0]) {
            handleFile(files[0]);
        }
    };
    return (_jsx("div", { className: "file-uploader", children: _jsxs("div", { className: `upload-zone ${dragActive ? 'active' : ''}`, onDragEnter: handleDrag, onDragLeave: handleDrag, onDragOver: handleDrag, onDrop: handleDrop, children: [_jsxs("div", { className: "upload-content", children: [_jsx("div", { className: "upload-icon", children: "\uD83D\uDCC4" }), _jsx("h3", { children: "Drag & Drop User Story" }), _jsx("p", { children: "Or click the button below to select a file" }), _jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => fileInputRef.current?.click(), disabled: isLoading, children: isLoading ? '⏳ Analyzing...' : '📁 Select File' }), _jsx("input", { ref: fileInputRef, type: "file", accept: ".md,.txt", onChange: handleFileInput, style: { display: 'none' } })] }), _jsx("div", { className: "file-types", children: _jsx("small", { children: "Supported formats: .md, .txt" }) })] }) }));
}
