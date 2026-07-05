import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import PDFViewer from "../components/PDFViewer";

function MergePDF() {
  const [files, setFiles] = useState([]);
  const [previewFile, setPreviewFile] = useState(null);

  const mergePDFs = async () => {
    if (files.length < 2) {
      alert("Please select at least 2 PDF files");
      return;
    }

    const formData = new FormData();
    files.forEach((file) => {
      formData.append("files", file);
    });

    const response = await axios.post(
      "http://127.0.0.1:8000/merge-pdfs",
      formData,
      { responseType: "blob" }
    );

    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "merged.pdf");
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  <Link to="/">← Back to Home</Link>

 return (
  <div style={{ padding: "40px" }}>
    <Link to="/">← Back to Home</Link>

    <h2>Merge PDF</h2>

    <input
      type="file"
      multiple
      accept="application/pdf"
      onChange={(e) => {
        const selected = Array.from(e.target.files);
        setFiles(selected);
        setPreviewFile(selected[0]);
      }}
    />

    {files.length > 0 && (
      <div>
        <h3>Selected PDFs</h3>

        {files.map((file, index) => (
          <button
            key={index}
            onClick={() => setPreviewFile(file)}
            style={{ margin: "5px" }}
          >
            {index + 1}. {file.name}
          </button>
        ))}
      </div>
    )}

    {previewFile && (
      <PDFViewer
        key={previewFile.name + previewFile.lastModified}
        file={previewFile}
      />
    )}

    <br />
    <br />

    <button onClick={mergePDFs}>Merge & Download</button>
  </div>
);

}


export default MergePDF;