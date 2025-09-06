import React from 'react';

interface SeasonBadgeProps {
  badgeUrl: string;
}

const SeasonBadge: React.FC<SeasonBadgeProps> = ({ badgeUrl }) => {
  return (
    <div className="season-badge">
      <img src={badgeUrl} alt="Season Badge" />
    </div>
  );
};

export default SeasonBadge;
