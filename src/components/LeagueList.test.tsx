import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import LeagueList from './LeagueList';
import { League } from '../App';

const mockLeagues: League[] = [
  {
    idLeague: '1',
    strLeague: 'Premier League',
    strSport: 'Soccer',
    strLeagueAlternate: 'PL',
  },
  {
    idLeague: '2',
    strLeague: 'NBA',
    strSport: 'Basketball',
    strLeagueAlternate: null,
  },
];

describe('LeagueList', () => {
  it('renders list of leagues', () => {
    const mockOnLeagueClick = jest.fn();
    render(<LeagueList leagues={mockLeagues} onLeagueClick={mockOnLeagueClick} />);
    expect(screen.getByText('Premier League')).toBeInTheDocument();
    expect(screen.getByText('NBA')).toBeInTheDocument();
  });

  it('displays sport and alternate name', () => {
    const mockOnLeagueClick = jest.fn();
    render(<LeagueList leagues={mockLeagues} onLeagueClick={mockOnLeagueClick} />);
    expect(screen.getByText('Sport: Soccer')).toBeInTheDocument();
    expect(screen.getByText('Alternate: PL')).toBeInTheDocument();
    expect(screen.getByText('Sport: Basketball')).toBeInTheDocument();
  });

  it('does not display alternate name if null', () => {
    const mockOnLeagueClick = jest.fn();
    render(<LeagueList leagues={mockLeagues} onLeagueClick={mockOnLeagueClick} />);
    expect(screen.queryByText('Alternate:')).not.toBeInTheDocument();
  });

  it('calls onLeagueClick when league is clicked', () => {
    const mockOnLeagueClick = jest.fn();
    render(<LeagueList leagues={mockLeagues} onLeagueClick={mockOnLeagueClick} />);
    const leagueItem = screen.getByText('Premier League').closest('div');
    if (leagueItem) {
      fireEvent.click(leagueItem);
      expect(mockOnLeagueClick).toHaveBeenCalledWith('1');
    }
  });
});
