import React from 'react';
import Images from './Images/Logo.png';

const Header1 = () =>{
    return(
        <>
            <div className="Header">
            <img className="Header-logo" src={Images} alt="logo" height="48" width="48"></img>
            <div className="Header-copy">
                <h1 className="Header-title">Keep Notes</h1>
                <p className="Header-subtitle">Capture ideas, reminders, and quick thoughts</p>
            </div>
            </div>
        </>
    );
};
export default Header1;