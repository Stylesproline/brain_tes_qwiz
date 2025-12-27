
import React, { useState, useCallback, useEffect } from 'react';
import { GameState } from './types';
import { LEVELS, INITIAL_COINS, HINT_COST } from './constants';
import { Header, Footer, LevelOverlay } from './components/GameUI';
import { LevelRenderer } from './levels/LevelRenderer';
import { getSmartHint } from './services/geminiService';
import { audioService } from './services/audioService';
import { FireworkEffect } from './components/FireworkEffect';

const App: React.FC = () => {
  const [gameStarted, setGameStarted] = useState(false);
  const [state, setState] = useState<GameState>({
    currentLevel: 1,
    coins: INITIAL_COINS,
    status: 'playing'
  });

  const [hintMessage, setHintMessage] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const currentLevelData = LEVELS.find(l => l.id === state.currentLevel) || LEVELS[0];

  // Эффект для проигрывания звука фейерверка при победе
  useEffect(() => {
    if (state.status === 'success') {
      const timer = setTimeout(() => {
        audioService.play('firework');
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [state.status]);

  const handleWin = useCallback(() => {
    setState(prev => ({ ...prev, status: 'success' }));
  }, []);

  const handleNext = () => {
    setState(prev => {
      const isLastLevel = prev.currentLevel >= LEVELS.length;
      return {
        ...prev,
        currentLevel: isLastLevel ? 1 : prev.currentLevel + 1,
        status: 'playing',
        coins: prev.coins + 20
      };
    });
    setHintMessage(null);
  };

  const handleRetry = () => {
    setState(prev => ({ ...prev, status: 'playing' }));
    setHintMessage(null);
  };

  const handleHint = async () => {
    if (state.coins >= HINT_COST) {
      audioService.play('hint');
      setState(prev => ({ ...prev, coins: prev.coins - HINT_COST }));
      const smartHint = await getSmartHint(currentLevelData.title, currentLevelData.hint);
      setHintMessage(smartHint);
    } else {
      alert("Недостаточно монет!");
    }
  };

  const handleSkip = () => {
    if (state.coins >= HINT_COST * 2) {
      setState(prev => ({ ...prev, coins: prev.coins - HINT_COST * 2 }));
      handleNext();
    } else {
      alert("Пропуск стоит 40 монет!");
    }
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    audioService.setSoundEnabled(next);
    audioService.play('click');
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-6xl font-black text-[#2d3436] mb-8 neo-shadow bg-yellow-400 p-8 rounded-[40px] border-4 border-[#2d3436] animate-pop">
          MIND QUEST
        </h1>
        <button 
          onClick={() => {
            audioService.init();
            audioService.play('click');
            audioService.startMusic();
            setGameStarted(true);
          }}
          className="bg-emerald-500 text-white text-3xl font-black px-12 py-6 rounded-3xl border-4 border-[#2d3436] neo-shadow neo-active"
        >
          START GAME
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center p-4 relative overflow-hidden">
      {state.status === 'success' && <FireworkEffect key={`fw-${state.currentLevel}`} />}

      <Header 
        level={state.currentLevel} 
        coins={state.coins} 
        onReset={handleRetry}
        soundEnabled={soundEnabled}
        toggleSound={toggleSound}
      />

      <main className="flex-1 w-full max-w-2xl flex flex-col items-center mt-6 z-10">
        <div className="bg-white/40 backdrop-blur-md border-4 border-[#2d3436] neo-shadow rounded-[40px] w-full p-8 flex flex-col items-center min-h-[65vh]">
          <h1 className="text-2xl font-black text-[#2d3436] text-center mb-6 px-4 uppercase tracking-tight h-16 flex items-center">
            {currentLevelData.title}
          </h1>

          {hintMessage && (
            <div className="bg-yellow-200 border-4 border-[#2d3436] p-4 rounded-2xl mb-6 w-full animate-pop">
              <p className="text-md font-black text-yellow-900">💡 {hintMessage}</p>
            </div>
          )}

          <div className="w-full h-[50vh] relative bg-white rounded-3xl border-4 border-[#2d3436] overflow-hidden">
            <LevelRenderer 
              levelId={state.currentLevel} 
              onWin={handleWin} 
            />
          </div>
        </div>
      </main>

      <div className="h-32"></div>
      <Footer onHint={handleHint} onSkip={handleSkip} />

      {state.status !== 'playing' && (
        <LevelOverlay 
          status={state.status} 
          onNext={handleNext} 
          onRetry={handleRetry} 
        />
      )}
    </div>
  );
};

export default App;
