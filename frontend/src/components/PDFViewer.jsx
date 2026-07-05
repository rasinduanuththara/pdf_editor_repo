import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

function PDFViewer({ file }) {
  const [numPages, setNumPages] = useState(null);

  return (
    <div>
      <h2>Preview</h2>

      <Document
        file={file}
        onLoadSuccess={({ numPages }) => setNumPages(numPages)}
        onLoadError={(error) => console.log("PDF load error:", error)}
      >
        {numPages &&
          Array.from({ length: numPages }, (_, index) => (
            <div key={index} style={{ marginBottom: "20px" }}>
              <Page pageNumber={index + 1} width={600} />
            </div>
          ))}
      </Document>
    </div>
  );
}

export default PDFViewer;