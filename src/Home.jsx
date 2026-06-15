import React from 'react';
import img from "./Images/img.png";
import Common from './Common';
import { NavLink } from 'react-router-dom';
import  './Index1.css';
const Home=()=>{
    return (
        <>
<Common name='Grow your Business with'
    imgsrc={img} visit="/service" btnname="Get Started"
/>
        </>
    );
};
export default Home;