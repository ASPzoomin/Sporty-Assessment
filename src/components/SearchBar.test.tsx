import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import SearchBar from './SearchBar';

describe('SearchBar', () => {
  it('renders input with correct placeholder', () => {
    render(<SearchBar searchTerm="" onSearchChange={() => {}} />);
    const input = screen.getByPlaceholderText('Search leagues...');
    expect(input).toBeInTheDocument();
  });

  it('displays the search term value', () => {
    const searchTerm = 'test';
    render(<SearchBar searchTerm={searchTerm} onSearchChange={() => {}} />);
    const input = screen.getByDisplayValue(searchTerm);
    expect(input).toBeInTheDocument();
  });

  it('calls onSearchChange when input changes', () => {
    const mockOnSearchChange = jest.fn();
    render(<SearchBar searchTerm="" onSearchChange={mockOnSearchChange} />);
    const input = screen.getByPlaceholderText('Search leagues...');
    fireEvent.change(input, { target: { value: 'new search' } });
    expect(mockOnSearchChange).toHaveBeenCalledWith('new search');
  });
});
