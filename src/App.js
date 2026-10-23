import React, { useState } from "react";
import { PDFDocument } from "pdf-lib";
import FileUpload from "./components/FileUpload";
import FileList from "./components/FileList";
import "./App.css";
 
function App() {
  const [pdfFiles, setPdfFiles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [totalPages, setTotalPages] = useState(0);

  // Handle file upload
  const handleFileUpload = async (files) => {
    setError("");
    const validFiles = [];
    let pageCount = 0;

    for (const file of files) {
      // Validate PDF files
      if (file.type !== "application/pdf") {
        setError(`${file.name} is not a valid PDF file`);
        continue;
      }

      try {
        // Read file and count pages
        const arrayBuffer = await file.arrayBuffer();
        const pdfDoc = await PDFDocument.load(arrayBuffer);
        const numPages = pdfDoc.getPageCount();

        validFiles.push({
          id: Date.now() + Math.random(),
          file: file,
          name: file.name,
          pages: numPages,
          arrayBuffer: arrayBuffer,
        });

        pageCount += numPages;
      } catch (err) {
        setError(`Error reading ${file.name}: ${err.message}`);
      }
    }

    if (validFiles.length > 0) {
      setPdfFiles([...pdfFiles, ...validFiles]);
      setTotalPages(totalPages + pageCount);
    }
  };

  // Handle file removal
  const handleRemoveFile = (id) => {
    const fileToRemove = pdfFiles.find((f) => f.id === id);
    if (fileToRemove) {
      setTotalPages(totalPages - fileToRemove.pages);
    }
    setPdfFiles(pdfFiles.filter((file) => file.id !== id));
  };

  // Handle file reordering
  const handleReorder = (newOrder) => {
    setPdfFiles(newOrder);
  };

  // Handle move up
  const handleMoveUp = (index) => {
    if (index === 0) return;
    const newFiles = [...pdfFiles];
    [newFiles[index - 1], newFiles[index]] = [
      newFiles[index],
      newFiles[index - 1],
    ];
    setPdfFiles(newFiles);
  };

  // Handle move down
  const handleMoveDown = (index) => {
    if (index === pdfFiles.length - 1) return;
    const newFiles = [...pdfFiles];
    [newFiles[index], newFiles[index + 1]] = [
      newFiles[index + 1],
      newFiles[index],
    ];
    setPdfFiles(newFiles);
  };

  // Merge PDFs
  const handleMergePDFs = async () => {
    if (pdfFiles.length === 0) {
      setError("Please upload at least one PDF file");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      // Create a new PDF document
      const mergedPdf = await PDFDocument.create();

      // Copy pages from each PDF in order
      for (const pdfFile of pdfFiles) {
        const pdfDoc = await PDFDocument.load(pdfFile.arrayBuffer);
        const copiedPages = await mergedPdf.copyPages(
          pdfDoc,
          pdfDoc.getPageIndices(),
        );
        copiedPages.forEach((page) => {
          mergedPdf.addPage(page);
        });
      }

      // Save the merged PDF
      const mergedPdfBytes = await mergedPdf.save();

      // Create download link
      const blob = new Blob([mergedPdfBytes], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `merged-${Date.now()}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setIsLoading(false);
    } catch (err) {
      setError(`Error merging PDFs: ${err.message}`);
      setIsLoading(false);
    }
  };

  // Clear all files
  const handleClearAll = () => {
    setPdfFiles([]);
    setTotalPages(0);
    setError("");
  };

  return (
    <div className="App">
      <header className="header">
        <h1>📄 PDF Merger</h1>
        <p>Upload, reorder, and merge your PDF files</p>
      </header>

      <main className="main-content">
        <FileUpload onFileUpload={handleFileUpload} />

        {error && (
          <div className="error-message">
            <span>⚠️ {error}</span>
            <button onClick={() => setError("")}>×</button>
          </div>
        )}

        {pdfFiles.length > 0 && (
          <>
            <div className="stats">
              <span>
                📋 {pdfFiles.length} file{pdfFiles.length !== 1 ? "s" : ""}
              </span>
              <span>
                📑 {totalPages} page{totalPages !== 1 ? "s" : ""} total
              </span>
            </div>

            <FileList
              files={pdfFiles}
              onRemove={handleRemoveFile}
              onReorder={handleReorder}
              onMoveUp={handleMoveUp}
              onMoveDown={handleMoveDown}
            />

            <div className="actions">
              <button
                className="btn btn-primary"
                onClick={handleMergePDFs}
                disabled={isLoading}>
                {isLoading ? (
                  <>
                    <span className="spinner"></span>
                    Merging PDFs...
                  </>
                ) : (
                  <>⬇️ Download Merged PDF</>
                )}
              </button>
              <button
                className="btn btn-secondary"
                onClick={handleClearAll}
                disabled={isLoading}>
                🗑️ Clear All
              </button>
            </div>
          </>
        )}

        {pdfFiles.length === 0 && !error && (
          <div className="empty-state">
            <p>No PDF files uploaded yet</p>
            <p className="hint">Upload PDF files above to get started</p>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>
          All processing happens in your browser - your files never leave your
          device
        </p>
      </footer>
    </div>
  );
}

export default App;
