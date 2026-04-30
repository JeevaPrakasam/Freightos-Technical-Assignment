import React from "react";
export default function Filters({ status, setStatus, name, setName }) {
  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Search by name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="">All</option>
        <option value="alive">Alive</option>
        <option value="dead">Dead</option>
      </select>
    </div>
  );
}