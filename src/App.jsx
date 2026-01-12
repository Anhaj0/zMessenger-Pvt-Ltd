import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Services from './pages/Services';
import CaseStudies from './pages/CaseStudies';
import Contact from './pages/Contact';

function App() {
  return (
    <div className="bg-dark min-h-screen text-white">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <footer style={{ padding: '4rem 0', borderTop: '1px solid #222', marginTop: '4rem', textAlign: 'center', color: '#666' }}>
        <p>&copy; {new Date().getFullYear()} zMessenger (Pvt) Ltd. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
