import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import CloudPage from "./pages/CloudPage";
import ParallelPage from "./pages/ParallelPage";
import AmdahlPage from "./pages/AmdahlPage";
import TheoryPage from "./pages/TheoryPage";
import PlaygroundPage from "./pages/PlaygroundPage";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cloud" element={<CloudPage />} />
          <Route path="/parallel" element={<ParallelPage />} />
          <Route path="/amdahl" element={<AmdahlPage />} />
          <Route path="/theory" element={<TheoryPage />} />
          <Route path="/playground" element={<PlaygroundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}