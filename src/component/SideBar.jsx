import React from "react";
import { 
  FaHome, 
  FaFire, 
  FaBookmark, 
  FaBook, 
  FaHistory 
} from "react-icons/fa";

const SideBar = () => {
  return (
    <div className="sidebar">
      <ul>
        <li className="home-icon">
          <FaHome className="icon" /> 
          <span>Home</span>
        </li>
        <li className="trending-icon">
          <FaFire className="icon" /> 
          <span>Trending</span>
        </li>
        <li className="subscriptions-icon">
          <FaBookmark className="icon" /> 
          <span>Subscriptions</span>
        </li>
        <li className="library-icon">
          <FaBook className="icon" /> 
          <span>Library</span>
        </li>
        <li className="history-icon">
          <FaHistory className="icon" /> 
          <span>History</span>
        </li>
      </ul>
    </div>
  );
};

export default SideBar;