import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

import SmoothScroll from "./components/SmoothScroll";
import Cursor from "./components/Cursor";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Manifesto from "./components/Manifesto";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Servers from "./components/Servers";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const Home = () => (
  <main data-testid="home-page" className="relative">
    <Nav />
    <Hero />
    <Marquee />
    <Manifesto />
    <Skills />
    <Projects />
    <Servers />
    <Contact />
    <Footer />
  </main>
);

export default function App() {
  return (
    <div className="App no-cursor">
      <div className="grain-overlay" />
      <Cursor />
      <SmoothScroll>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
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
