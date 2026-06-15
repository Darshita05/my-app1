import React from 'react';
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../node_modules/bootstrap/dist/js/bootstrap.bundle";
import Home from './Home';
import  './Index1.css'
import About1 from './About1';
import Contact1 from './Contact1';
import Navbar1 from './Navbar1';
import Service from './Service';
import { Route,Routes } from 'react-router-dom';


const App5=()=>{
    return (
        <>
<Navbar1/>
<Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/about1" element={<About1/>}/>
  <Route path="/contact1" element={<Contact1/>}/>
  <Route path="/Service" element={<Service/>}/>
</Routes>
        </>
    );
};
export default App5;