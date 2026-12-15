import { useState } from 'react'
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Team from './pages/Team';
import About from './pages/About';
import Contact from './pages/Contact';
import "./App.css"

function App() {
 

  return (
    <>
     <Router>
       <Navbar/>
       <div className='container my-3'>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/team' element={<Team/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path='/contact' element={<Contact/>}/>
        </Routes>
       </div>
     </Router>
    </>
  )
}

export default App
