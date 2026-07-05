import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import PDFThumbnailViewer from "../components/PDFThumbnailViewer";

function PageManager() {
  const [file, setFile] = useState(null);
  const [selectedPages, setSelectedPages] = useState([]);

  const downloadFile = (response, filename) => {
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const extractPages = async () => {
    if (!file) {
      alert("Select a PDF");
      return;
    }

    if (selectedPages.length === 0) {
      alert("Select at least one page");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("selected_pages", JSON.stringify(selectedPages));

    const response = await axios.post(
      "http://127.0.0.1:8000/extract-pages",
      formData,
      { responseType: "blob" }
    );

    downloadFile(response, "extracted_pages.pdf");
  };

  const deletePages = async () => {
    if (!file) {
      alert("Select a PDF");
      return;
    }

    if (selectedPages.length === 0) {
      alert("Select pages to delete");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("selected_pages", JSON.stringify(selectedPages));

    const response = await axios.post(
      "http://127.0.0.1:8000/delete-pages",
      formData,
      { responseType: "blob" }
    );

    downloadFile(response, "deleted_pages.pdf");
  };

  return (
    <div style={{ padding: "40px" }}>
      <Link to="/">← Back to Home</Link>

      <h2>Page Manager</h2>
      <p>Select pages and extract or delete them.</p>

      <input
        type="file"
        accept="application/pdf"
        onChange={(e) => {
          setFile(e.target.files[0]);
          setSelectedPages([]);
        }}
      />

      <br />
      <br />

      {file && (
        <>
          <button onClick={extractPages}>Extract Selected Pages</button>

          <button
            onClick={deletePages}
            style={{ marginLeft: "10px" }}
          >
            Delete Selected Pages
          </button>

          <PDFThumbnailViewer
            key={file.name + file.lastModified}
            file={file}
            selectedPages={selectedPages}
            setSelectedPages={setSelectedPages}
          />
        </>
      )}
    </div>
  );
}

export default PageManager;