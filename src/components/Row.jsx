import React from 'react';
import Tile from './Tile.jsx';

function Row({ guess, statuses }) {
  const tiles = [];

  for (let i = 0; i < 5; i++) {
    const letter = guess[i] || '';
    const status = statuses[i] || '';
    tiles.push(<Tile key={i} letter={letter} status={status} />);
  }

  return <div className="board-row">{tiles}</div>;
}

export default Row;
