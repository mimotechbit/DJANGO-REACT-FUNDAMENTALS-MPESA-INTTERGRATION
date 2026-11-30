import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css';
import { Link, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/contact'; // confirm file is named contact.jsx (or use ./pages/Contact)
import Services from './pages/Services';
import Upload from './pages/Upload';
import payment from './pages/payment';




//Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function App() {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link> 
        <Link to="/about">About</Link> 
        <Link to="/contact">Contact</Link> 
        <Link to="/services">Services</Link>
        <Link to="/upload">Upload Products</Link>
        <Link to="/payment" className='btn btn-outline-success'>Pay now</Link>
        
        
        
      </nav>
     <h1> <marquee behavior="" direction="">Welcome to ShopHive</marquee></h1>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services/>} />
        <Route path="/upload" element={<Upload/>} />
        <Route path="/payments" element={<payment/>} />


      
        <Route path="*" element={<h2>Page not found</h2>} />
      </Routes>
    </div>
  );
}

export default App;