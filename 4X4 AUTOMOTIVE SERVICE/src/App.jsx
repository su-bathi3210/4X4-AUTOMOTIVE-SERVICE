import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from 'react-router-dom';
import Home from './Components/Home';
import Footer from './Components/Footer';
import NavBar from './Components/NavBar';
import Contact from './Components/Contact';
import About from './Components/About';
import Gallery from './Components/Gallery';

function App() {
  return (
    <Router>
      <>
        <NavBar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/Contact' element={<Contact />} />
          <Route path='/About' element={<About />} />
          <Route path='/Gallery' element={<Gallery />} />
        </Routes>
        <Footer />
      </>
    </Router>
  );
}

export default App;