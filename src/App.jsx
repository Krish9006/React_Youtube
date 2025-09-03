import React from "react";
import Header from "./component/Header"; // your header component
import Sidebar from "./component/Sidebar"; // your sidebar
import VideoList from "./component/VideoList";

function App() {
  return (
    <>
      <Header />
      <Sidebar />
      <div className="main-content">
        <VideoList />
      </div>
    </>
  );
}

export default App;
