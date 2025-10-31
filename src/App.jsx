import React from 'react';
import './App.css';
import { Routes, Route } from "react-router-dom";
import MainNavbar from "./components/MainNavbar";

// صفحات (كل صفحة ملف منفصل)
import Home from "./pages/Home";
import About from "./pages/About";
import Menu from "./pages/Menu";
import Contact from "./pages/Contact";

function App() {
  return (
    <>
      <MainNavbar />
      <main style={{ paddingTop: "4.5rem" }}>
        {/* paddingTop علشان النّاف بار ثابت ممكن يغطي المحتوى */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
