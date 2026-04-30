import React from "react";

export default function Character({ character }) {
  const getStatusColor = () => {
    if (character.status === "Alive") return "#55cc44"; // green
    if (character.status === "Dead") return "#d63d2e"; // red
    return "#9e9e9e"; // gray
  };

  return (
    <div className="card">
      <img src={character.image} alt={character.name} />

      <div className="card-content">
        <h2>{character.name}</h2>

        <div className="status">
          <span
            className="dot"
            style={{ backgroundColor: getStatusColor() }}
          ></span>
          <span>
            {character.status} - {character.species}
          </span>
        </div>

      </div>
    </div>
  );
}