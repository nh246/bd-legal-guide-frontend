import React, { useState, useRef } from 'react';
import { Upload, FileText, X, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';

export const UploadPanel = ({ onUpload, isPro = false }) => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const inputRef = useRef(null);

  if (!isPro) {
    return (
      <div className="glass-card p-6 rounded-xl border border-dashed border-legal-border">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full bg-legal-dark flex items-center justify-center mx-auto mb-3">
            <FileText size={24} className="text-legal-muted" />
          </div>
          <h3 className="text-sm font-semibold text-legal-text mb-1">Document Analysis</h3>
          <p className="text-xs text-legal-muted mb-3">Upload PDF contracts, notices, or legal documents for AI analysis</p>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-400 text-xs font-medium border border-amber-500/20">
            <AlertCircle size={12} />
            PRO Feature
          </div>
        </div>
      </div>
    );
  }

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (selectedFile) => {
    if (selectedFile.type !== 'application/pdf') {
      alert('Please upload a PDF file');
      return;
    }
    if (selectedFile.size > 10 * 1024 * 1024) {
      alert('File size must be less than 10MB');
      return;
    }
    setFile(selectedFile);
    setUploaded(false);
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setUploading(false);
    setUploaded(true);
    if (onUpload) {
      onUpload({
        sessionId: 'doc_' + Date.now(),
        summary: 'Document analyzed successfully. Key points extracted.',
        redFlags: ['Clause 3(b) contains ambiguous termination language', 'Missing signature date on page 2']
      });
    }
  };

  const clearFile = () => {
    setFile(null);
    setUploaded(false);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-1">
        <FileText size={16} className="text-primary-400" />
        <h3 className="text-sm font-semibold text-legal-text">Document Upload</h3>
      </div>

      {!file ? (
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`glass-card p-6 rounded-xl border-2 border-dashed cursor-pointer transition-all ${
            dragActive 
              ? 'border-primary-500 bg-primary-500/5' 
              : 'border-legal-border hover:border-primary-500/30'
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".pdf"
            onChange={handleChange}
            className="hidden"
          />
          <div className="text-center">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 transition-all ${
              dragActive ? 'bg-primary-500/20' : 'bg-legal-dark'
            }`}>
              <Upload size={24} className={dragActive ? 'text-primary-400' : 'text-legal-muted'} />
            </div>
            <p className="text-sm text-legal-text mb-1">
              <span className="text-primary-400">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-legal-muted">PDF up to 10MB</p>
          </div>
        </div>
      ) : (
        <div className="glass-card p-4 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                <FileText size={20} className="text-red-400" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-legal-text truncate">{file.name}</p>
                <p className="text-xs text-legal-muted">{(file.size / 1024).toFixed(1)} KB</p>
              </div>
            </div>
            <button
              onClick={clearFile}
              className="p-1.5 rounded-lg hover:bg-red-500/10 text-legal-muted hover:text-red-400 transition-all"
            >
              <X size={16} />
            </button>
          </div>

          {!uploaded ? (
            <button
              onClick={handleUpload}
              disabled={uploading}
              className="w-full btn-primary text-sm py-2.5 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {uploading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Analyzing Document...
                </>
              ) : (
                <>
                  <Upload size={16} />
                  Analyze Document
                </>
              )}
            </button>
          ) : (
            <div className="flex items-center gap-2 text-sm text-emerald-400">
              <CheckCircle size={16} />
              Document analyzed successfully
            </div>
          )}
        </div>
      )}
    </div>
  );
};
