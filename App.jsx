import React from 'react';
import './App.css';
import  { Toaster } from 'react-hot-toast';
import { Notify } from './react-hot-toast';
const GlassmorphismWebsite = () => {

  const handleLoginClick = () => {
    //alert('Login button clicked!');
    Notify('Login button clicked!')
  };

  const handleRegisterClick = () => {
    //alert('Register button clicked!');
    Notify('Register button clicked!')
  };

  const handlePlayButtonClick = () => {
    // alert('Play Video button clicked!');
    Notify('Play button clicked')
  };

  return (
    <div className="app">
      <Toaster/>
      <header>
        <div className="navbar">
          <div className="logo">
            <a href="#">Logo</a>
            <i className="fa-sharp-duotone fa-solid fa-circle-chevron-right"></i>
          </div>
          <ul className="menu">
            <li><a href="#">Home</a></li>
            <li><a href="#">Latest</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">Offers</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
          <div className="buttons">
            <input type="button" value="Login" onClick={handleLoginClick} />
            <input type="button" value="Register" onClick={handleRegisterClick} />
          </div>
        </div>
        <div className="text-content">
          <h2>Learn To Enjoy,<br />Every Moment Of Your Life</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Porro vel dignissimos molestiae consequatur eaque ab necessitatibus nisi ducimus animi fugit.</p>
        </div>
        <div className="play-button" onClick={handlePlayButtonClick}>
          <span className="play-video">Play Video</span>
          <i className="fa-solid fa-play"></i>
        </div>
      </header>
    </div>
  );
};
export default GlassmorphismWebsite;
