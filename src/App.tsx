import React, { useEffect, useState } from 'react';
import LeagueList from './components/LeagueList';
import SearchBar from './components/SearchBar';
import SportDropdown from './components/SportDropdown';
import SeasonBadge from './components/SeasonBadge';

export interface League {
  idLeague: string;
  strLeague: string;
  strSport: string;
  strLeagueAlternate: string | null;
}

const ALL_LEAGUES_API = 'https://www.thesportsdb.com/api/v1/json/3/all_leagues.php';

const App: React.FC = () => {
  const [leagues, setLeagues] = useState<League[]>([]);
  const [filteredLeagues, setFilteredLeagues] = useState<League[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSport, setSelectedSport] = useState('All');
  const [selectedLeagueId, setSelectedLeagueId] = useState<string | null>(null);
  const [badgeUrl, setBadgeUrl] = useState<string | null>(null);
  const [badgeCache, setBadgeCache] = useState<Record<string, string>>({});

  useEffect(() => {
    fetch(ALL_LEAGUES_API)
      .then(res => res.json())
      .then(data => {
        if (data.leagues) {
          setLeagues(data.leagues);
          setFilteredLeagues(data.leagues);
        }
      })
      .catch(err => console.error('Error fetching leagues:', err));
  }, []);

  useEffect(() => {
    let filtered = leagues;
    if (searchTerm) {
      filtered = filtered.filter(league =>
        league.strLeague.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (selectedSport !== 'All') {
      filtered = filtered.filter(league => league.strSport === selectedSport);
    }
    setFilteredLeagues(filtered);
  }, [leagues, searchTerm, selectedSport]);

  const handleLeagueClick = async (leagueId: string) => {
    setSelectedLeagueId(leagueId);
    if (badgeCache[leagueId]) {
      setBadgeUrl(badgeCache[leagueId]);
      return;
    }
    try {
      const response = await fetch(`https://www.thesportsdb.com/api/v1/json/3/search_all_seasons.php?badge=1&id=${leagueId}`);
      const data = await response.json();
      if (data.seasons && data.seasons.length > 0) {
        const badge = data.seasons[0].strBadge;
        setBadgeUrl(badge);
        setBadgeCache(prev => ({ ...prev, [leagueId]: badge }));
      }
    } catch (err) {
      console.error('Error fetching badge:', err);
    }
  };

  return (
    <div className="app">
      <h1>Sports Leagues</h1>
      <div className="filters">
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <SportDropdown selectedSport={selectedSport} onSportChange={setSelectedSport} leagues={leagues} />
      </div>
      <LeagueList leagues={filteredLeagues} onLeagueClick={handleLeagueClick} />
      {badgeUrl && <SeasonBadge badgeUrl={badgeUrl} />}
    </div>
  );
};

export default App;
