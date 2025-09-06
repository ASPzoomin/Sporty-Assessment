import React from 'react';
import { render, screen, waitFor, fireEvent, act } from '@testing-library/react';
import App from './App';

// Mock fetch globally
global.fetch = jest.fn();

const mockFetch = global.fetch as jest.MockedFunction<typeof fetch>;

describe('App', () => {
  beforeEach(() => {
    mockFetch.mockClear();
  });

  it('renders title', async () => {
    mockFetch.mockResolvedValueOnce({
      json: () => Promise.resolve({ leagues: [] }),
    } as Response);

    await act(async () => {
      render(<App />);
    });
    expect(screen.getByText('Sports Leagues')).toBeInTheDocument();
  });

  it('fetches leagues on mount', async () => {
    const mockLeagues = [
      {
        idLeague: '1',
        strLeague: 'Premier League',
        strSport: 'Soccer',
        strLeagueAlternate: null,
      },
    ];

    mockFetch.mockResolvedValueOnce({
      json: () => Promise.resolve({ leagues: mockLeagues }),
    } as Response);

    await act(async () => {
      render(<App />);
    });

    await waitFor(() => {
      expect(screen.getByText('Premier League')).toBeInTheDocument();
    });

    expect(mockFetch).toHaveBeenCalledWith('https://www.thesportsdb.com/api/v1/json/3/all_leagues.php');
  });

  it('filters leagues based on search term', async () => {
    const mockLeagues = [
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
    ];

    mockFetch.mockResolvedValueOnce({
      json: () => Promise.resolve({ leagues: mockLeagues }),
    } as Response);

    await act(async () => {
      render(<App />);
    });

    await waitFor(() => {
      expect(screen.getByText('Premier League')).toBeInTheDocument();
      expect(screen.getByText('NBA')).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText('Search leagues...');
    fireEvent.change(searchInput, { target: { value: 'Premier' } });

    await waitFor(() => {
      expect(screen.getByText('Premier League')).toBeInTheDocument();
      expect(screen.queryByText('NBA')).not.toBeInTheDocument();
    });
  });

  it('filters leagues based on selected sport', async () => {
    const mockLeagues = [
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
    ];

    mockFetch.mockResolvedValueOnce({
      json: () => Promise.resolve({ leagues: mockLeagues }),
    } as Response);

    await act(async () => {
      render(<App />);
    });

    await waitFor(() => {
      expect(screen.getByText('Premier League')).toBeInTheDocument();
      expect(screen.getByText('NBA')).toBeInTheDocument();
    });

    const sportSelect = screen.getByDisplayValue('All');
    fireEvent.change(sportSelect, { target: { value: 'Soccer' } });

    await waitFor(() => {
      expect(screen.getByText('Premier League')).toBeInTheDocument();
      expect(screen.queryByText('NBA')).not.toBeInTheDocument();
    });
  });

  it('fetches badge on league click', async () => {
    const mockLeagues = [
      {
        idLeague: '1',
        strLeague: 'Premier League',
        strSport: 'Soccer',
        strLeagueAlternate: null,
      },
    ];

    const mockBadgeData = {
      seasons: [{ strBadge: 'https://example.com/badge.png' }],
    };

    mockFetch
      .mockResolvedValueOnce({
        json: () => Promise.resolve({ leagues: mockLeagues }),
      } as Response)
      .mockResolvedValueOnce({
        json: () => Promise.resolve(mockBadgeData),
      } as Response);

    await act(async () => {
      render(<App />);
    });

    await waitFor(() => {
      expect(screen.getByText('Premier League')).toBeInTheDocument();
    });

    const leagueItem = screen.getByText('Premier League').closest('div');
    if (leagueItem) {
      fireEvent.click(leagueItem);
    }

    await waitFor(() => {
      const img = screen.getByAltText('Season Badge');
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute('src', 'https://example.com/badge.png');
    });

    expect(mockFetch).toHaveBeenCalledWith('https://www.thesportsdb.com/api/v1/json/3/search_all_seasons.php?badge=1&id=1');
  });
});
