import React, { useState } from "react";

function IgracForm({ dodajIgraca }) {
  const [ime, setIme] = useState("");
  const [klub, setKlub] = useState("");
  const [pozicija, setPozicija] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!ime || !klub || !pozicija) return;
    dodajIgraca({ ime, klub, pozicija });
    setIme("");
    setKlub("");
    setPozicija("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <div>
        <label>Ime: </label>
        <input type="text" value={ime} onChange={(e) => setIme(e.target.value)} />
      </div>
      <div>
        <label>Klub: </label>
        <input type="text" value={klub} onChange={(e) => setKlub(e.target.value)} />
      </div>
      <div>
        <label>Pozicija: </label>
        <input type="text" value={pozicija} onChange={(e) => setPozicija(e.target.value)} />
      </div>
      <button type="submit" style={{ marginTop: "10px" }}>Dodaj igrača</button>
    </form>
  );
}

export default IgracForm;