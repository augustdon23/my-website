import React, { useState } from 'react';
import './colorguess.css';

interface Guess {
  number: number;
  distance: number;
  color: string;
  text: string;
  timestamp: number;
}

const ColorGuessGame = () => {
  const [targetNumber, setTargetNumber] = useState<number>(Math.floor(Math.random() * 50) + 1);
  const [guess, setGuess] = useState<string>('');
  const [guesses, setGuesses] = useState<Guess[]>([]);
  const [gameWon, setGameWon] = useState<boolean>(false);
  const [inputError, setInputError] = useState<string>('');

  const newGame = () => {
    setTargetNumber(Math.floor(Math.random() * 50) + 1);
    setGuesses([]);
    setGameWon(false);
    setGuess('');
    setInputError('');
  };

  const getColorFromDistance = (guessNum: number , target: number) => {
    const distance = Math.abs(guessNum - target);
    
    if (distance === 0) return 'perfect-match'; 
    if (distance <= 2) return 'very-close'; 
    if (distance <= 5) return 'close'; 
    if (distance <= 10) return 'warm'; 
    if (distance <= 20) return 'cool';
    return 'cold'; 
  };

  const getDistanceText = (guessNum: number, target: number) => {
    const distance = Math.abs(guessNum - target);
    if (distance === 0) return 'Perfect!';
    if (distance <= 2) return 'Very Hot';
    if (distance <= 5) return 'Hot';
    if (distance <= 10) return 'Warm';
    if (distance <= 20) return 'Cool';
    return 'Cold';
  };

  const handleGuess = () => {
    setInputError('');
    

    if (guess.trim() === '') {
      setInputError('Please enter a number');
      return;
    }
    
    const guessNum = parseInt(guess);
    
    if (isNaN(guessNum)) {
      setInputError('Please enter a valid number');
      return;
    }
    
    if (guessNum < 1 || guessNum > 50) {
      setInputError('Number must be between 1 and 50');
      return;
    }
    
    if (guesses.some(g => g.number === guessNum)) {
      setInputError('You already guessed that number!');
      return;
    }
    
    const newGuess = {
      number: guessNum,
      distance: Math.abs(guessNum - targetNumber),
      color: getColorFromDistance(guessNum, targetNumber),
      text: getDistanceText(guessNum, targetNumber),
      timestamp: Date.now()
    };
    
    setGuesses(prev => [...prev, newGuess]);
    setGuess('');
    
    if (guessNum === targetNumber) {
      setGameWon(true);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setGuess(value);
    
    if (inputError) {
      setInputError('');
    }
   
    if (value && !isNaN(parseInt(value))) {
      const num = parseInt(value);
      if (num < 1 || num > 50) {
        setInputError('Number must be between 1-50');
      } else if (guesses.some(g => g.number === num)) {
        setInputError('Already guessed!'); 
      }
    }
  };


  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleGuess();
    }
  };


  const sortedGuesses = [...guesses].sort((a, b) => a.distance - b.distance);

  return (
    <div className="game-container">
      <div className="game-wrapper">
        <div className="header">
          <h1 className="title">
            ColorGuess
          </h1>
          <p className="subtitle">Guess the number between 1-50. Colors show how close you are!</p>
        </div>
        <div className="game-card">
          {gameWon ? (
            <div className="win-section">
              <h2 className="win-title">Congratulations! 🎉</h2>
              <p className="win-text">
                You found the number <span className="target-number">{targetNumber}</span> in {guesses.length} guesses!
              </p>
              <button onClick={newGame} className="new-game-button">New Game</button>
            </div>
          ) : (
            <div>
              <div className="input-section">
                <label className="input-label">
                  Enter your guess (1-50):
                </label>
                <div className="input-group">
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={guess}
                    onChange={handleInputChange}
                    onKeyPress={handleKeyPress}
                    placeholder="Enter a number..."
                    className={`number-input ${inputError ? 'input-error' : ''}`}
                  />
                  <button
                    onClick={handleGuess}
                    disabled={!!inputError || !guess.trim()}
                    className="guess-button"
                  >
                    Guess!
                  </button>
                </div>
                
                {inputError && (
                  <div className="error-message">
                    {inputError}
                  </div>
                )}
              </div>

              <div className="stats-grid">
                  <div className="stat-value">{guesses.length}</div>
                  <div className="stat-label">Guesses Made</div>
              </div>
            </div>
          )}
        </div>

        {!gameWon && guesses.length === 0 && (
          <div className="game-card">
            <h3 className="legend-title">Color Guide:</h3>
            <div className="legend-grid">
              <div className="legend-item">
                <div className="legend-color perfect-match"></div>
                <span>Perfect Match</span>
              </div>
              <div className="legend-item">
                <div className="legend-color very-close"></div>
                <span>Very Hot (±2)</span>
              </div>
              <div className="legend-item">
                <div className="legend-color close"></div>
                <span>Hot (±5)</span>
              </div>
              <div className="legend-item">
                <div className="legend-color warm"></div>
                <span>Warm (±10)</span>
              </div>
              <div className="legend-item">
                <div className="legend-color cool"></div>
                <span>Cool (±20)</span>
              </div>
              <div className="legend-item">
                <div className="legend-color cold"></div>
                <span>Cold ❄️</span>
              </div>
            </div>
          </div>
        )}

        {guesses.length > 0 && (
          <div className="game-card">
            <div className="history-header">
              <h3 className="history-title">Your Guesses</h3>
              <button onClick={newGame} className="reset-button">New Game</button>
            </div>
            
            <div className="guess-list">
              {sortedGuesses.map((g, index) => (
                <div key={g.timestamp} className={`guess-item ${g.color}`}>
                  <div className="guess-content">
                    <span className="guess-number">{g.number}</span>
                    <span className="guess-text">{g.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ColorGuessGame;