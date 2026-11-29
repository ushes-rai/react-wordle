import React from 'react';

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE']
];

function Keyboard({ onKeyPress, keyStatuses }) {
  return (
    <div className="keyboard">
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="keyboard-row">
          {row.map((key) => {
            const status = keyStatuses[key] || '';
            const label = key === 'BACKSPACE' ? 'DEL' : key;
            return (
              <button
                key={key}
                className={`key-btn ${status} ${key.length > 1 ? 'wide-key' : ''}`}
                onClick={() => onKeyPress(key)}
              >
                {label}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export default Keyboard;
