import React, { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Profile from "./pages/Profile";
import Contact from "./pages/Contact";
import { ThemeProvider } from "./context/ThemeContext";
import LoadingScreen from "./components/LoadingScreen";

function App() {
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [showLoading, setShowLoading] = useState(true);

  useEffect(() => {
    const stored = window.sessionStorage.getItem("portfolioLoadingComplete");
    if (stored === "true") {
      setLoadingComplete(true);
      setShowLoading(false);
    }
  }, []);

  const handleLoadingComplete = () => {
    window.sessionStorage.setItem("portfolioLoadingComplete", "true");
    setLoadingComplete(true);
    setShowLoading(false);
  };

  return (
    <ThemeProvider>
      {showLoading && !loadingComplete ? (
        <LoadingScreen onComplete={handleLoadingComplete} />
      ) : (
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </BrowserRouter>
      )}
    </ThemeProvider>
  );
}

export default App;