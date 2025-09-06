import React from 'react';
import { League } from '../App';

interface SportDropdownProps {
  selectedSport: string;
  onSportChange: (sport: string) => void;
  leagues: League[];
}

const SportDropdown: React.FC<SportDropdownProps> = ({ selectedSport, onSportChange, leagues }) => {
  const sports = ['All', ...Array.from(new Set(leagues.map(league => league.strSport)))];

  return (
    <select value={selectedSport} onChange={(e) => onSportChange(e.target.value)} className="sport-dropdown">
      {sports.map(sport => (
        <option key={sport} value={sport}>{sport}</option>
      ))}
    </select>
  );
};

export default SportDropdown;
