import React, { useState, useEffect } from "react";
import IgracForm from "./components/IgracForm";
import IgracList from "./components/IgracList";

function App() {
  const [igraci, setIgraci] = useState([]);

  useEffect(() => {
    const storedIgraci = JSON.parse(localStorage.getItem("igraci"));
    if (storedIgraci) setIgraci(storedIgraci);
  }, []);

  useEffect(() => {
    localStorage.setItem("igraci", JSON.stringify(igraci));
  }, [igraci]);

  const dodajIgraca = (igrac) => {
    setIgraci([...igraci, igrac]);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "20px auto", fontFamily: "Arial, sans-serif" }}>
      <h1>Fantazi ABA liga</h1>
      <IgracForm dodajIgraca={dodajIgraca} />
      <IgracList igraci={igraci} />
    </div>
  );
}

export default App;