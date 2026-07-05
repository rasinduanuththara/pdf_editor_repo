import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import "./PDFThumbnailViewer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

function PDFThumbnailViewer({ file, selectedPages, setSelectedPages }) {
  const [numPages, setNumPages] = useState(null);

  const togglePage = (pageNumber) => {
    if (selectedPages.includes(pageNumber)) {
      setSelectedPages(selectedPages.filter((p) => p !== pageNumber));
    } else {
      setSelectedPages([...selectedPages, pageNumber].sort((a, b) => a - b));
    }
  };

  return (
    <div className="thumbnail-section">
      <h3>Page Thumbnails</h3>

      <Document
        file={file}
        onLoadSuccess={({ numPages }) => setNumPages(numPages)}
        onLoadError={(error) => console.log("Thumbnail PDF error:", error)}
      >
        <div className="thumbnail-grid">
          {numPages &&
            Array.from({ length: numPages }, (_, index) => {
              const pageNumber = index + 1;
              const selected = selectedPages.includes(pageNumber);

              return (
                <div
                  key={pageNumber}
                  className={`thumbnail-card ${selected ? "selected" : ""}`}
                  onClick={() => togglePage(pageNumber)}
                >
                  <Page
                    pageNumber={pageNumber}
                    width={140}
                    renderTextLayer={false}
                    renderAnnotationLayer={false}
                  />

                  <div className="page-label">
                    Page {pageNumber}
                  </div>
                </div>
              );
            })}
        </div>
      </Document>

      {selectedPages.length > 0 && (
        <div className="selected-pages">
          Selected pages: {selectedPages.join(", ")}
        </div>
      )}
    </div>
  );
}

export default PDFThumbnailViewer;