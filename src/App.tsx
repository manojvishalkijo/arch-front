import React from "react";
import { Helmet } from "react-helmet";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import "./index.css";

function App() {
  return (
    <Router>
      <Helmet>
        <title>ARCH Studio</title>
        <meta name="description" content="Architecture & Design Solutions" />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        {/* ✅ Navbar visible on all pages */}
        <Navbar />
        

        {/* ✅ Page content */}
        <main className="flex-1">
          <Routes>
              <Route path="/" element={<Home />} />  {/* Default landing page */}

            <Route path="/home" element={<Home />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
