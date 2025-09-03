import React from "react";
import { FaSearch, FaMicrophone, FaBell, FaVideo } from "react-icons/fa";

const Header = () => {
    return (
        <header className="youtube-header">
            <div className="youtube-logo">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/4/42/YouTube_icon_%282013-2017%29.png" 
                  alt="YouTube Logo" 
                />
                <h1>YouTube</h1>
            </div>
            <div className="youtube-search">
                <input type="text" placeholder="Search" />
                <button className="search-btn"><FaSearch /></button>
                <button className="mic-btn"><FaMicrophone /></button>
            </div>
            <div className="youtube-right">
                <FaVideo className="header-icon" />
                <FaBell className="header-icon" />
                <img 
                  src="https://www.pngall.com/wp-content/uploads/5/User-Profile-PNG-High-Quality-Image.png" 
                  alt="User Profile" 
                  className="profile-icon"
                />
            </div>
        </header>
    );
};

export default Header;
