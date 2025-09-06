import React from 'react';
import { render, screen } from '@testing-library/react';
import SeasonBadge from './SeasonBadge';

describe('SeasonBadge', () => {
  it('renders image with correct src and alt', () => {
    const badgeUrl = 'https://example.com/badge.png';
    render(<SeasonBadge badgeUrl={badgeUrl} />);
    const img = screen.getByAltText('Season Badge');
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', badgeUrl);
  });
});
