import React, { useState, type ChangeEvent, type FormEvent } from "react";
import "./SearchBar.css";


export function SearchBar() {
  const [searchText, setSearchText] = useState<string>("");

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchText(event.target.value);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <form className="search-bar-container" onSubmit={handleSubmit}>
      <label htmlFor="search-input" className="search-icon">
        🔍
      </label>
      <input
        type="text"
        id="search-input"
        placeholder="Pesquise um produto"
        className="search-input"
        value={searchText}
        onChange={handleInputChange}
      />
    </form>
  );
}
