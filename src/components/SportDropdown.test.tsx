import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import SportDropdown from './SportDropdown';
import { League } from '../App';

const mockLeagues: League[] = [
  {
    idLeague: '1',
    strLeague: 'Premier League',
    strSport: 'Soccer',
    strLeagueAlternate: null,
  },
  {
    idLeague: '2',
    strLeague: 'NBA',
    strSport: 'Basketball',
    strLeagueAlternate: null,
  },
  {
    idLeague: '3',
    strLeague: 'NFL',
    strSport: 'American Football',
    strLeagueAlternate: null,
  },
];

describe('SportDropdown', () => {
  it('renders select with All and unique sports', () => {
    const mockOnSportChange = jest.fn();
    render(<SportDropdown selectedSport="All" onSportChange={mockOnSportChange} leagues={mockLeagues} />);
    expect(screen.getByDisplayValue('All')).toBeInTheDocument();
    expect(screen.getByText('Soccer')).toBeInTheDocument();
    expect(screen.getByText('Basketball')).toBeInTheDocument();
    expect(screen.getByText('American Football')).toBeInTheDocument();
  });

  it('calls onSportChange when selection changes', () => {
    const mockOnSportChange = jest.fn();
    render(<SportDropdown selectedSport="All" onSportChange={mockOnSportChange} leagues={mockLeagues} />);
    const select = screen.getByDisplayValue('All');
    fireEvent.change(select, { target: { value: 'Soccer' } });
    expect(mockOnSportChange).toHaveBeenCalledWith('Soccer');
  });
});
