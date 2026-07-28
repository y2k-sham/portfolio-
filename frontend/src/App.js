import { useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

import SmoothScroll from "./components/SmoothScroll";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Servers from "./components/Servers";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Store from "./components/Store";

const Home = ({ theme, onToggleTheme }) => (
  <main data-testid="home-page" className="relative">
    <Nav theme={theme} onToggleTheme={onToggleTheme} />
    <Hero />
    <Marquee />
    <Skills />
    <Projects />
    <Servers />
    <Contact />
    <Footer />
  </main>
);

export default function App() {
  const [theme, setTheme] = useState("dark");
  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <div className={`App ${theme === "light" ? "light" : ""}`} data-testid="app-root">
      <div className="grain-overlay" />
      <SmoothScroll>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home theme={theme} onToggleTheme={toggleTheme} />} />
            <Route path="/store" element={<Store />} />
          </Routes>
        </BrowserRouter>
      </SmoothScroll>
      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#000",
            color: "#fff",
            border: "1px solid #2a2a2a",
            borderRadius: 0,
            fontFamily: "Coolvetica, Arial Black, sans-serif",
            fontWeight: 700,
          },
        }}
      />
    </div>
  );
}
