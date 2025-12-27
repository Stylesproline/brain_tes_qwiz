
import React from 'react';
import { LevelStatus } from '../types';
import { HINT_COST } from '../constants';
import { audioService } from '../services/audioService';
import { SPRITES } from '../assets/sprites';

interface HeaderProps {
  level: number;
  coins: number;
  onReset: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
}

export const Header: React.FC<HeaderProps> = ({ level, coins, onReset, soundEnabled, toggleSound }) => (
  <div className="flex justify-between items-center p-6 w-full max-w-2xl mx-auto">
    <div className="bg-yellow-400 border-4 border-[#2d3436] neo-shadow px-6 py-2 rounded-2xl text-xl font-black">
      LEVEL {level}
    </div>
    <div className="flex items-center gap-3">
      <div className="bg-white border-4 border-[#2d3436] neo-shadow px-4 py-2 rounded-2xl flex items-center gap-2 font-black text-lg">
        <span className="text-2xl">{SPRITES.ui.coin}</span> {coins}
      </div>
      <button onClick={() => { audioService.play('click'); toggleSound(); }} className="bg-indigo-400 border-4 border-[#2d3436] neo-shadow neo-active w-12 h-12 rounded-2xl flex items-center justify-center text-white text-xl">
        {soundEnabled ? SPRITES.ui.sound_on : SPRITES.ui.sound_off}
      </button>
      <button onClick={() => { audioService.play('click'); onReset(); }} className="bg-red-400 border-4 border-[#2d3436] neo-shadow neo-active w-12 h-12 rounded-2xl flex items-center justify-center text-white text-xl">
        {SPRITES.ui.retry}
      </button>
    </div>
  </div>
);

interface FooterProps {
  onHint: () => void;
  onSkip: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onHint, onSkip }) => (
  <div className="fixed bottom-10 left-0 right-0 flex justify-center gap-8 px-4">
    <button onClick={() => { audioService.play('click'); onHint(); }} className="bg-blue-400 border-4 border-[#2d3436] neo-shadow neo-active px-8 py-4 rounded-3xl flex flex-col items-center group transition-transform hover:scale-105">
      <span className="text-3xl">{SPRITES.ui.hint}</span>
      <span className="text-md font-black text-white uppercase tracking-wider">Hint</span>
      <span className="text-xs font-bold text-white/80">-{HINT_COST} COINS</span>
    </button>
    <button onClick={() => { audioService.play('click'); onSkip(); }} className="bg-emerald-400 border-4 border-[#2d3436] neo-shadow neo-active px-8 py-4 rounded-3xl flex flex-col items-center transition-transform hover:scale-105">
      <span className="text-3xl">{SPRITES.ui.skip}</span>
      <span className="text-md font-black text-white uppercase tracking-wider">Skip</span>
    </button>
  </div>
);

export const LevelOverlay: React.FC<{status: LevelStatus; onNext: () => void; onRetry: () => void}> = ({ status, onNext, onRetry }) => {
  if (status === 'playing') return null;
  const isSuccess = status === 'success';
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-pop">
      <div className="bg-white border-[6px] border-[#2d3436] neo-shadow p-10 rounded-[40px] max-w-md w-full text-center">
        <div className="text-7xl mb-6">{isSuccess ? SPRITES.ui.win : SPRITES.ui.fail}</div>
        <h2 className={`text-5xl font-black mb-4 tracking-tighter ${isSuccess ? 'text-emerald-500' : 'text-red-500'}`}>
          {isSuccess ? 'GENIUS!' : 'TRY AGAIN!'}
        </h2>
        <p className="text-gray-500 mb-10 text-xl font-bold">
          {isSuccess ? 'That brain is huge!' : 'Logic is hard, but you are harder!'}
        </p>
        <button onClick={() => { audioService.play('click'); isSuccess ? onNext() : onRetry(); }} className={`w-full py-5 rounded-3xl border-4 border-[#2d3436] neo-shadow neo-active text-white text-2xl font-black ${isSuccess ? 'bg-emerald-500' : 'bg-red-500'}`}>
          {isSuccess ? 'NEXT LEVEL' : 'RETRY'}
        </button>
      </div>
    </div>
  );
};
