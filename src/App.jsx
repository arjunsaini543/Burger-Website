import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Outlet } from "react-router-dom";
import "./App.css";
import { useState } from "react";

function App() {
  const [itemcount, setitemcount] = useState({});

  const handleAdd = (id) => {
    setitemcount((prev) => {
      const updated = { ...prev };
      updated[id] = (updated[id] || 0) + 1;
      return updated;
    });
  };

  const handleRemove = (id) => {
    setitemcount((prev) => {
      const updated = { ...prev };
      if (!updated[id] || updated[id] <= 1) {
        delete updated[id];
      } else {
        updated[id] -= 1;
      }
      return updated;
    });
  };

  return (
    <>
      <Navbar />
      <Outlet context={{ itemcount, handleAdd, handleRemove }} />
      <Footer />
    </>
  );
}

export default App;
