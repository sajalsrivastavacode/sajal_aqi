import React from 'react';
import { Wind, Activity, MapPin } from 'lucide-react';
import { getAqiLevel } from '../services/api';
import './AqiCard.css';

const AqiCard = ({ data }) => {
  const { aqi, city, dominentpol } = data;
  const level = getAqiLevel(aqi);

  return (
    <div className="aqi-card glass-panel" style={{ '--card-accent': level.color }}>
      <div className="aqi-header">
        <div className="location-badge">
          <MapPin size={16} />
          <span>{city}</span>
        </div>
        <div className="status-badge" style={{ backgroundColor: level.color }}>
          {level.label}
        </div>
      </div>

      <div className="aqi-main">
        <div className="aqi-value-container">
          <span className="aqi-label">US AQI</span>
          <span className="aqi-value" style={{ color: level.color }}>{aqi}</span>
        </div>
        <div className="aqi-info">
          <p className="aqi-description">{level.description}</p>
          <div className="pollutant-info">
            <Wind size={16} />
            <span>Dominant Pollutant: <strong>{dominentpol ? dominentpol.toUpperCase() : 'N/A'}</strong></span>
          </div>
        </div>
      </div>

      {/* Decorative background element */}
      <div className="card-glow" style={{ background: level.color }}></div>
    </div>
  );
};

export default AqiCard;
