import React from 'react'
import "../style/home.css";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function Inventory() {
  return (
    <>
      <div className="home">
        <Sidebar />
        <div className="home-container">
          <Header />
          <div className="widgets">
          <h2>Inventery</h2>
          </div>
        </div>
      </div>
    </>
  )
}
