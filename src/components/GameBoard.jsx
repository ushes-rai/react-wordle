import React from 'react';
import Row from './Row.jsx';
import { evaluateGuess } from '../App.jsx';

function GameBoard({ pastGuesses, currentGuess, solutionWord }) {
  const totalRows = 6;
  const rows = [];

  for (let i = 0; i < totalRows; i++) {
    if (i < pastGuesses.length) {
      const guess = pastGuesses[i];
      const statuses = evaluateGuess(guess, solutionWord);
      rows.push(<Row key={i} guess={guess} statuses={statuses} />);
    } else if (i === pastGuesses.length) {
      rows.push(<Row key={i} guess={currentGuess} statuses={[]} />);
    } else {
      rows.push(<Row key={i} guess="" statuses={[]} />);
    }
  }

  return <div className="game-board">{rows}</div>;
}

export default GameBoard;
