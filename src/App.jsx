import React, { useState, useEffect, useCallback } from 'react';
import GameBoard from './components/GameBoard.jsx';
import Keyboard from './components/Keyboard.jsx';
import './App.css';

const WORD_LIST = ['REACT', 'STATE', 'PROPS', 'HOOKS', 'LOGIC', 'ARRAY', 'BUILD', 'NODES'];

// Two-pass evaluation to handle duplicate letters accurately
export function evaluateGuess(guess, solution) {
  const result = Array(5).fill('absent');
  const solutionLetters = solution.split('');
  const guessLetters = guess.split('');

  // First pass: mark exact matches (green)
  guessLetters.forEach((letter, index) => {
    if (letter === solutionLetters[index]) {
      result[index] = 'correct';
      solutionLetters[index] = null;
    }
  });

  // Second pass: mark misplaced letters (yellow)
  guessLetters.forEach((letter, index) => {
    if (result[index] !== 'correct') {
      const foundIndex = solutionLetters.indexOf(letter);
      if (foundIndex !== -1) {
        result[index] = 'present';
        solutionLetters[foundIndex] = null;
      }
    }
  });

  return result;
}

function App() {
  const [solutionWord, setSolutionWord] = useState('');
  const [currentGuess, setCurrentGuess] = useState('');
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS'); // 'IN_PROGRESS' | 'WON' | 'LOST'

  // Pick a random target word on initial load
  useEffect(() => {
    const randomWord = WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)];
    setSolutionWord(randomWord);
  }, []);

  const handleKeyInput = useCallback(
    (key) => {
      if (gameStatus !== 'IN_PROGRESS') return;

      if (key === 'ENTER') {
        if (currentGuess.length !== 5) return;

        const updatedGuesses = [...pastGuesses, currentGuess];
        setPastGuesses(updatedGuesses);
        setCurrentGuess('');

        if (currentGuess === solutionWord) {
          setGameStatus('WON');
        } else if (updatedGuesses.length === 6) {
          setGameStatus('LOST');
        }
        return;
      }

      if (key === 'BACKSPACE') {
        setCurrentGuess((prev) => prev.slice(0, -1));
        return;
      }

      if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
        setCurrentGuess((prev) => prev + key);
      }
    },
    [currentGuess, gameStatus, pastGuesses, solutionWord]
  );

  // Physical keyboard listener
  useEffect(() => {
    const onKeyDown = (event) => {
      const key = event.key.toUpperCase();
      if (key === 'ENTER' || key === 'BACKSPACE' || /^[A-Z]$/.test(key)) {
        handleKeyInput(key);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKeyInput]);

  // Compute highest-priority status for each letter on the virtual keyboard
  const getKeyStatuses = () => {
    const statuses = {};
    const priority = { correct: 3, present: 2, absent: 1 };

    pastGuesses.forEach((guess) => {
      const evaluation = evaluateGuess(guess, solutionWord);
      guess.split('').forEach((letter, index) => {
        const currentStatus = evaluation[index];
        const existingStatus = statuses[letter];
        if (!existingStatus || priority[currentStatus] > priority[existingStatus]) {
          statuses[letter] = currentStatus;
        }
      });
    });

    return statuses;
  };

  const resetGame = () => {
    const randomWord = WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)];
    setSolutionWord(randomWord);
    setCurrentGuess('');
    setPastGuesses([]);
    setGameStatus('IN_PROGRESS');
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>WORDLE</h1>
      </header>

      <GameBoard
        pastGuesses={pastGuesses}
        currentGuess={currentGuess}
        solutionWord={solutionWord}
      />

      <Keyboard onKeyPress={handleKeyInput} keyStatuses={getKeyStatuses()} />

      {gameStatus !== 'IN_PROGRESS' && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2>{gameStatus === 'WON' ? 'You Won!' : 'Game Over'}</h2>
            <p>
              {gameStatus === 'WON'
                ? `You guessed the word in ${pastGuesses.length} tries.`
                : `The hidden word was: ${solutionWord}`}
            </p>
            <button onClick={resetGame}>Play Again</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
