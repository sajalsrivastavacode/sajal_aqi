import React, { useState } from 'react';
import { CloudSun } from 'lucide-react';
import SearchBox from './components/SearchBox';
import AqiCard from './components/AqiCard';
import { fetchAqiData } from './services/api';
import './App.css';

function App() {
  const [aqiData, setAqiData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (city) => {
    setLoading(true);
    setError(null);
    setAqiData(null);

    try {
      const result = await fetchAqiData(city);
      if (result.status === "ok") {
        setAqiData(result.data);
      } else {
        setError("Could not find data for this location.");
      }
    } catch (err) {
      setError("An error occurred while fetching data.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">AirAware</h1>
        <p className="app-subtitle">Check real-time air quality index anywhere.</p>
      </header>

      <SearchBox onSearch={handleSearch} />

      {loading && (
        <div className="loading-spinner"></div>
      )}

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {aqiData && !loading && (
        <AqiCard data={aqiData} />
      )}

      {!aqiData && !loading && !error && (
        <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', opacity: 0.7 }}>
          <CloudSun size={48} style={{ marginBottom: '1rem', color: 'var(--color-primary)' }} />
          <p>Search for a city to see the current Air Quality Index.</p>
        </div>
      )}
    </div>
  );
}

export default App;
