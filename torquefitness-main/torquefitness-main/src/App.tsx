import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BranchProvider } from './BranchContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Programs } from './pages/Programs';
import { About } from './pages/About';
import { Branches } from './pages/Branches';
import { Contact } from './pages/Contact';

export default function App() {
  return (
    <BranchProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/programs" element={<Programs />} />
              <Route path="/about" element={<About />} />
              <Route path="/branches" element={<Branches />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </BranchProvider>
  );
}
