import React, { useState } from 'react';
import { Search } from 'lucide-react';
import './SearchBox.css'; // We'll assume some specific styles or rely on index.css

const SearchBox = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <form className="search-box-container glass-panel" onSubmit={handleSubmit}>
      <Search className="search-icon" size={20} />
      <input
        type="text"
        className="search-input"
        placeholder="Enter city name..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit" className="search-button">
        Check AQI
      </button>
    </form>
  );
};

export default SearchBox;

