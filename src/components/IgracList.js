import React from "react";

function IgracList({ igraci }) {
  if (igraci.length === 0) return <p>Nema dodatih igrača.</p>;

  return (
    <table border="1" cellPadding="5" cellSpacing="0" style={{ width: "100%" }}>
      <thead>
        <tr>
          <th>Ime</th>
          <th>Klub</th>
          <th>Pozicija</th>
        </tr>
      </thead>
      <tbody>
        {igraci.map((igrac, index) => (
          <tr key={index}>
            <td>{igrac.ime}</td>
            <td>{igrac.klub}</td>
            <td>{igrac.pozicija}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default IgracList;