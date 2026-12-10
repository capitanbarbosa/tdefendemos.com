import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import Portada from "./Portada";
import Services from "./pages/Services";
import Team from "./pages/Team";
import Publications from "./pages/Publications";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Nosotros from "./pages/Nosotros";

function SitePages() {
  const { pathname } = useLocation();
  return (
    <>
      {pathname === "/" ? (
        <Portada />
      ) : (
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/servicios" element={<Services />} />
              <Route path="/nuestro-equipo" element={<Team />} />
              <Route path="/publicaciones" element={<Publications />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/contacto" element={<Contact />} />
              <Route path="/nosotros" element={<Nosotros />} />
            </Routes>
          </main>
          <Footer />
        </div>
      )}
      <WhatsAppButton />
    </>
  );
}

export default function App() {
  return <Router><SitePages /></Router>;
}
