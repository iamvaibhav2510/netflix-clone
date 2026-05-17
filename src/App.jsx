import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min'
import './App.css'
import PlayList from './Components/PlayList'
import Navbar from './Components/Navbar'
import { BrowserRouter,Routes, Route} from 'react-router-dom';
import Home from './Pages/Home';
import About from './Pages/About';
import Pricing from './Pages/Pricing';
import Customer from './Pages/Customer';
import Footer from './Components/Footer'


function App() {
  return (
    <>
    <BrowserRouter>
      <Navbar/>
      <div className="page-content py-5">
        <Routes>
          <Route path="/" element={<Home/>}></Route>
          <Route path="/about" element={<About/>}></Route>
          <Route path="/prices" element={<Pricing/>}></Route>
          <Route path="/customercare" element={<Customer/>}></Route>
      </Routes>
      </div>
    </BrowserRouter>
    <PlayList/>
    {/* <Footer/>     */}
    </>
  )
}

export default App