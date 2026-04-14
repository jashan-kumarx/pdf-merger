import React, { useState } from "react";

function FileList({ files, onRemove, onReorder, onMoveUp, onMoveDown }) {
  const [draggedIndex, setDraggedIndex] = useState(null);

  const handleDragStart = (e, index) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    const newFiles = [...files];
    const draggedFile = newFiles[draggedIndex];
    newFiles.splice(draggedIndex, 1);
    newFiles.splice(index, 0, draggedFile);

    setDraggedIndex(index);
    onReorder(newFiles);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  return (
    <div className="file-list">
      <h3>Uploaded Files</h3>
      <div className="file-items">
        {files.map((file, index) => (
          <div
            key={file.id}
            className={`file-item ${draggedIndex === index ? "dragging" : ""}`}
            draggable
            onDragStart={(e) => handleDragStart(e, index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDragEnd={handleDragEnd}>
            <div className="file-drag-handle">
              <span className="drag-icon">⋮⋮</span>
            </div>
            <div className="file-info">
              <div className="file-name">
                <span className="file-icon">📄</span>
                <span className="name">{file.name}</span>
              </div>
              <div className="file-meta">
                <span>
                  {file.pages} page{file.pages !== 1 ? "s" : ""}
                </span>
                <span className="separator">•</span>
                <span>{formatFileSize(file.file.size)}</span>
              </div>
            </div>
            <div className="file-actions">
              <button
                className="btn-icon"
                onClick={() => onMoveUp(index)}
                disabled={index === 0}
                title="Move up">
                ▲
              </button>
              <button
                className="btn-icon"
                onClick={() => onMoveDown(index)}
                disabled={index === files.length - 1}
                title="Move down">
                ▼
              </button>
              <button
                className="btn-icon btn-remove"
                onClick={() => onRemove(file.id)}
                title="Remove file">
                ×
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FileList;
