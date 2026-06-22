import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import About from './Pages/About';
import Testimonials from './Pages/Testimonials';
import Contact from './Pages/Contact';
import LandingPage from './Pages/LandingPage';
function App() {


  return (
    <>
    <Router>
          <Routes>
          <Route path="/" element={<LandingPage />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
    </Router>

    </>
  )
}

export default App
