import "./App.css";
import React, { useState } from "react";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Footer from "./Components/Footer/Footer";
import Login from "./Pages/Login";
import Dashboard from "./Pages/Dashboard";

import NotFound from "./Components/NotFound/NotFound";
import SerialMaster from "./Pages/SerialMaster";
import JobCardForm from "./Pages/JobCardForm";

import ItemMaster from "./Pages/ItemMaster";
//  face app

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/*" element={<NotFound />} />
          <Route path="/" element={<Login />} />
          <Route path="/Dashboard" element={<Dashboard />} />
          <Route path="/JobCardForm" element={<JobCardForm />} />
          <Route path="/ItemMaster" element={<ItemMaster />} />
          <Route path="/SerialMaster" element={<SerialMaster />} />
        </Routes>
      </BrowserRouter>
      <Footer />
    </>
  );
}

export default App;
