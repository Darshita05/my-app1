import React from 'react';
import about from "./Images/about.png";
import { NavLink } from 'react-router-dom';
import  './Index1.css';
import Common from './Common';
const About=()=>{
    return (
        <>
<Common name='welcome to About Page'
    imgsrc={about} visit="/contact1" btnname="Contactnow"
/>
        </>
    );
};
export default About;