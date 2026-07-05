import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MergePDF from "./pages/MergePDF";
import PageManager from "./pages/PageManager";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/merge" element={<MergePDF />} />
        <Route path="/manager" element={<PageManager />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;