import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Features from "./pages/Features";
import Contact from "./pages/Contact";
import Track from "./pages/TrackHealth";
import Carousel from "./components/Carousel";
import "./App.css";
 

function App() {
  // Load logs from localStorage
  const [logs, setLogs] = useState(() => {
    const saved = localStorage.getItem("logs");
    return saved ? JSON.parse(saved) : [];
  });
  // Save logs to localStorage whenever logs change
  useEffect(() => {
    localStorage.setItem("logs", JSON.stringify(logs));
  }, [logs]);

  return (

    <Router>
     
      <Navbar></Navbar>
      <Routes>
       
     <Route path="/" element={<Home logs={logs} setLogs={setLogs} />} />
        <Route path="/track" element={<Track setLogs={setLogs} />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />
        <Route path="/contact" element={<Contact />} />
       
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
