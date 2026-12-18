import { useState, useEffect } from 'react';

export default function CodeViewerModal({
  kicker,
  title,
  files,
  defaultFile,
  featuredFiles = [],
  onClose,
}) {
  const allFileNames = Object.keys(files).sort((a, b) => {
    const aFeat = featuredFiles.indexOf(a);
    const bFeat = featuredFiles.indexOf(b);
    if (aFeat !== -1 && bFeat !== -1) return aFeat - bFeat;
    if (aFeat !== -1) return -1;
    if (bFeat !== -1) return 1;
    return a.localeCompare(b);
  });

  const initialFile =
    defaultFile && files[defaultFile] ? defaultFile : allFileNames[0] || '';
  const [selectedFile, setSelectedFile] = useState(initialFile);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSelectedFile(initialFile);
  }, [initialFile]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const code = files[selectedFile] || '';

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in non-HTTPS contexts
    }
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="modal-window modal-window-wide"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <span className="modal-kicker">{kicker}</span>
            <h3>{title}</h3>
          </div>
          <button
            type="button"
            className="chat-close"
            onClick={onClose}
            aria-label="Close code viewer"
          >
            ✕
          </button>
        </div>

        <div className="code-viewer-layout">
          <aside className="code-file-list" aria-label="Project files">
            {allFileNames.map((fileName) => {
              const isFeatured = featuredFiles.includes(fileName);
              return (
                <button
                  key={fileName}
                  type="button"
                  className={`code-file-item ${
                    selectedFile === fileName ? 'active' : ''
                  }`}
                  onClick={() => setSelectedFile(fileName)}
                  title={fileName}
                >
                  <span className="code-file-name">{fileName}</span>
                  {isFeatured && <span className="code-file-dot" title="Highlighted file" />}
                </button>
              );
            })}
          </aside>

          <div className="code-pane">
            <div className="code-pane-bar">
              <span className="code-pane-path">{selectedFile}</span>
              <button
                type="button"
                className="code-copy-btn"
                onClick={handleCopy}
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <pre className="code-pre">
              <code>{code}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
