import React from "react";
import { useEffect, useState } from "react";
import Character from "./components/Character";
import Filters from "./components/Filters";
import Pagination from "./components/Pagination";

const API = "https://rickandmortyapi.com/api/character";

export default function App() {
  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const [name, setName] = useState("");
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchCharacters = async () => {
    try {
      setLoading(true);

      let url = `${API}?page=${page}`;
      if (status) url += `&status=${status}`;
      if (name) url += `&name=${name}`;

      const res = await fetch(url);
      const data = await res.json();

      setCharacters(data.results || []);
      setTotalPages(data.info?.pages || 1);
    } catch (err) {
      console.error(err);
      setCharacters([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCharacters();
  }, [page, status, name]);

  return (
    <div className="container">
      <h1>Rick & Morty Characters</h1>

      <Filters
        status={status}
        setStatus={setStatus}
        name={name}
        setName={setName}
      />

      {loading ? (
        <div className="loader">
          <div className="spinner"></div>
          <p>Loading characters...</p>
        </div>
      ) : characters.length === 0 ? (
        <div className="no-data">
          <h2>No characters found 😔</h2>
          <p>Try a different name or filter</p>
        </div>
      ) : (
        <div className="grid">
          {characters.map((char) => (
            <Character key={char.id} character={char} />
          ))}
        </div>
      )}

      <Pagination page={page} setPage={setPage} totalPages={totalPages} />
    </div>
  );
}