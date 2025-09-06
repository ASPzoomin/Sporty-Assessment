import React from 'react';
import { League } from '../App';

interface LeagueListProps {
  leagues: League[];
  onLeagueClick: (leagueId: string) => void;
}

const LeagueList: React.FC<LeagueListProps> = ({ leagues, onLeagueClick }) => {
  return (
    <div className="league-list">
      {leagues.map(league => (
        <div key={league.idLeague} className="league-item" onClick={() => onLeagueClick(league.idLeague)}>
          <h3>{league.strLeague}</h3>
          <p>Sport: {league.strSport}</p>
          {league.strLeagueAlternate && <p>Alternate: {league.strLeagueAlternate}</p>}
        </div>
      ))}
    </div>
  );
};

export default LeagueList;
