import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <h1>Company PDF Editor</h1>
      <p>Simple PDF tools for company document work</p>

      <div className="tool-grid">
        <Link to="/merge" className="tool-card">
          <h2>Merge PDF</h2>
          <p>Combine multiple PDFs into one file</p>
        </Link>

        <div className="tool-card ">
          <Link to="/manager" className="tool-card">
             <h2>Page Manager</h2>
             <p>Extract or delete selected PDF pages</p>
          </Link>
        </div>

        <div className="tool-card disabled">
          <h2>Rotate PDF</h2>
          <p>Coming soon</p>
        </div>

        <div className="tool-card disabled">
          <h2>Delete Pages</h2>
          <p>Coming soon</p>
        </div>
      </div>
    </div>
  );
}

export default Home;