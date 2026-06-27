import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { getShuffledData } from './data';
import { speak, playPopSound, playSuccessFanfare } from './audio';
import { ArrowRight } from 'lucide-react';

const PHASES = {
  QUIZ: 'QUIZ',
  SUCCESS: 'SUCCESS'
};

function App() {
  const [gameData, setGameData] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [phase, setPhase] = useState(PHASES.QUIZ);
  const [incorrectGuesses, setIncorrectGuesses] = useState([]);
  const [animatingCorrect, setAnimatingCorrect] = useState(false);
  const [shuffledOptions, setShuffledOptions] = useState([]);

  // Initialize game data
  useEffect(() => {
    setGameData(getShuffledData());
  }, []);

  const currentItem = gameData[currentIndex];

  // Shuffle options when current item changes so correct answer isn't always on the same side
  useEffect(() => {
    if (currentItem) {
      const options = [...currentItem.options];
      // Randomly swap the two options
      if (Math.random() > 0.5) {
        options.reverse();
      }
      setShuffledOptions(options);
    }
  }, [currentItem]);

  // Speak when question appears
  useEffect(() => {
    if (phase === PHASES.QUIZ && currentItem) {
      setTimeout(() => {
        speak(`「${currentItem.word}」は、どっちかな？`);
      }, 500);
    }
  }, [currentIndex, phase, currentItem]);

  if (!currentItem) return null; // Loading state

  const targetWord = currentItem.word;

  const handleGuess = (word) => {
    if (word === currentItem.word) {
      // Correct!
      setAnimatingCorrect(true);
      playPopSound();
      speak(word);
      
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FFB6C1', '#87CEFA', '#FFD700', '#98FB98']
      });
      
      setTimeout(() => {
        handleWordCompleted();
      }, 1500);
    } else {
      // Incorrect - gently fly away
      if (!incorrectGuesses.includes(word)) {
        setIncorrectGuesses([...incorrectGuesses, word]);
      }
    }
  };

  const handleWordCompleted = () => {
    setPhase(PHASES.SUCCESS);
    setAnimatingCorrect(false);
    playSuccessFanfare();
    speak(`${targetWord}！よくできました！`);
    
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.4 },
      colors: ['#FFD700', '#FFFFFF', '#FFB6C1', '#87CEFA']
    });
  };

  const handleNext = () => {
    setIncorrectGuesses([]);
    setPhase(PHASES.QUIZ);
    // If we reach the end, shuffle and start over
    if (currentIndex + 1 >= gameData.length) {
      setGameData(getShuffledData());
      setCurrentIndex(0);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  return (
    <div className="app-container">
      <div className="header">
        {phase === PHASES.QUIZ ? 'どっちかな？' : 'よくできました！'}
      </div>

      <div className="screen-content">
        {/* === QUIZ PHASE === */}
        {phase === PHASES.QUIZ && (
          <>
            <div className={`target-image animate-float ${animatingCorrect ? 'animate-pop-in' : ''}`}>
              {currentItem.image}
            </div>
            
            <div className="balloons-container">
              {shuffledOptions.map((word, idx) => {
                const isIncorrect = incorrectGuesses.includes(word);
                const isCorrect = word === currentItem.word;
                const isAnimatingCorrect = isCorrect && animatingCorrect;

                return (
                  <div 
                    key={`${currentIndex}-${idx}`}
                    className={`balloon balloon-${idx % 2 === 0 ? currentItem.color : 'yellow'} 
                      ${isIncorrect ? 'animate-float-away' : 'animate-float'}
                      ${isAnimatingCorrect ? 'animate-expand' : ''}`}
                    onClick={() => handleGuess(word)}
                    style={{ animationDelay: isIncorrect || isAnimatingCorrect ? '0s' : `${idx * 0.5}s` }}
                  >
                    {word}
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* === SUCCESS PHASE === */}
        {phase === PHASES.SUCCESS && (
          <div className="tracing-container animate-pop-in" style={{ justifyContent: 'center', gap: '30px', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="target-image animate-float" style={{ fontSize: '150px' }}>
              {currentItem.image}
            </div>
            <div style={{ fontSize: '70px', fontWeight: 'bold', color: 'var(--primary)', letterSpacing: '5px' }}>
              {targetWord}
            </div>
            <button className="btn btn-primary" onClick={handleNext} style={{ marginTop: '20px' }}>
              つぎへ！ <ArrowRight size={24} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
