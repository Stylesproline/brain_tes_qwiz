
import React, { useState, useRef } from 'react';
import { audioService } from '../services/audioService';
import { SPRITES } from '../assets/sprites';
import { LEVELS } from '../constants';

interface LevelProps {
  config: any;
  onWin: () => void;
}

const getRelativeCoords = (e: React.MouseEvent | React.TouchEvent, container: HTMLDivElement | null) => {
  if (!container) return { x: 0, y: 0 };
  const rect = container.getBoundingClientRect();
  const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
  const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
  return { x: clientX - rect.left, y: clientY - rect.top };
};

const ChoiceLevel: React.FC<LevelProps> = ({ config, onWin }) => {
  const options = [SPRITES.fruits.strawberry, SPRITES.fruits.watermelon, SPRITES.fruits.apple];
  return (
    <div className="relative flex justify-around items-center h-full w-full">
      {options.map((emoji, idx) => (
        <div 
          key={idx}
          className={`${idx === 1 ? 'text-4xl' : idx === 0 ? 'text-9xl' : 'text-6xl'} cursor-pointer hover:scale-110 transition-transform`}
          onClick={() => {
            if (idx === config.correctIndex) { audioService.play('win'); onWin(); }
            else { audioService.play('fail'); }
          }}
        >
          {emoji}
        </div>
      ))}
    </div>
  );
};

const DragBridgeLevel: React.FC<LevelProps> = ({ config, onWin }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isSolved, setIsSolved] = useState(false);
  const [pos, setPos] = useState(config.startPos);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging || isSolved) return;
    const coords = getRelativeCoords(e, containerRef.current);
    const newX = coords.x - dragOffset.x;
    const newY = coords.y - dragOffset.y;
    setPos({ x: newX, y: newY });

    const [minX, maxX] = config.targetZone.x;
    const [minY, maxY] = config.targetZone.y;
    if (newX > minX && newX < maxX && newY > minY && newY < maxY) {
      setIsSolved(true);
      setIsDragging(false);
      audioService.play('win');
    }
  };

  return (
    <div ref={containerRef} className="relative h-full w-full bg-blue-50/50 touch-none overflow-hidden" 
      onMouseMove={onMove} onTouchMove={onMove} onMouseUp={() => setIsDragging(false)} onTouchEnd={() => setIsDragging(false)}>
      <div className="absolute left-8 top-1/2 -translate-y-1/2 text-7xl">{SPRITES.animals.cat}</div>
      <div className="absolute right-8 top-1/2 -translate-y-1/2 text-7xl">{SPRITES.animals.fish}</div>
      <div style={{ left: isSolved ? '50%' : `${pos.x}px`, top: isSolved ? '50%' : `${pos.y}px`, transform: isSolved ? 'translate(-50%, -50%)' : 'none' }}
        onMouseDown={(e) => { if(!isSolved) { audioService.play('click'); const c = getRelativeCoords(e, containerRef.current); setDragOffset({x: c.x-pos.x, y: c.y-pos.y}); setIsDragging(true); }}}
        className="absolute w-36 h-12 bg-[#8b4513] border-4 border-[#2d3436] neo-shadow-sm flex items-center justify-center text-white font-black"
      >
        {isSolved ? SPRITES.objects.bridge : SPRITES.objects.plank}
      </div>
      {isSolved && <div onClick={onWin} className="absolute inset-0 z-20 flex items-center justify-center cursor-pointer bg-white/10">
        <div className="bg-white border-4 border-emerald-500 p-6 rounded-3xl neo-shadow animate-bounce text-emerald-600 font-black">WIN! CLICK</div>
      </div>}
    </div>
  );
};

const InputLevel: React.FC<LevelProps> = ({ config, onWin }) => {
  const [val, setVal] = useState("");
  return (
    <div className="flex flex-col items-center gap-8 justify-center h-full">
      <div className="text-[180px] leading-none relative">
        {SPRITES.objects.tshirt}
        <div className="absolute top-[45%] left-[35%] w-8 h-8 bg-black/10 rounded-full border-2 border-dashed border-red-500/30"></div>
        <div className="absolute top-[45%] right-[35%] w-8 h-8 bg-black/10 rounded-full border-2 border-dashed border-red-500/30"></div>
      </div>
      <div className="flex gap-4">
         <input type="number" value={val} onChange={(e) => setVal(e.target.value)} className="w-24 p-4 text-3xl font-black rounded-2xl border-4 border-[#2d3436] neo-shadow text-center outline-none" />
         <button onClick={() => { if(val === config.answer) { audioService.play('win'); onWin(); } else { audioService.play('fail'); } }} className="px-6 py-4 bg-indigo-500 text-white font-black rounded-2xl border-4 border-[#2d3436] neo-shadow neo-active">OK</button>
      </div>
    </div>
  );
};

const DragSunLevel: React.FC<LevelProps> = ({ config, onWin }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isNight, setIsNight] = useState(false);
  const [pos, setPos] = useState({ x: 20, y: 20 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging || isNight) return;
    const c = getRelativeCoords(e, containerRef.current);
    const nX = c.x - dragOffset.x; const nY = c.y - dragOffset.y;
    setPos({ x: nX, y: nY });
    if (nY < config.exitThreshold.y || nX < config.exitThreshold.x[0] || nX > config.exitThreshold.x[1]) {
      setIsNight(true); setIsDragging(false); audioService.play('win'); setTimeout(onWin, 1000);
    }
  };

  return (
    <div ref={containerRef} className={`relative h-full w-full transition-colors duration-1000 ${isNight ? 'bg-indigo-950' : 'bg-sky-300'}`}
      onMouseMove={onMove} onTouchMove={onMove} onMouseUp={() => setIsDragging(false)} onTouchEnd={() => setIsDragging(false)}>
      {!isNight && <div style={{ left: `${pos.x}px`, top: `${pos.y}px` }} onMouseDown={(e) => { audioService.play('click'); const c = getRelativeCoords(e, containerRef.current); setDragOffset({x:c.x-pos.x, y:c.y-pos.y}); setIsDragging(true); }}
        className="absolute text-7xl cursor-grab">{SPRITES.objects.sun}</div>}
      <div className="absolute inset-0 flex items-center justify-center text-[100px]">
        {isNight ? SPRITES.animals.owl_awake : SPRITES.animals.owl_asleep}
      </div>
    </div>
  );
};

const FridgeLevel: React.FC<LevelProps> = ({ config, onWin }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scale, setScale] = useState(1);
  return (
    <div className="relative h-full w-full flex flex-col items-center justify-end pb-12 gap-6">
      <div onClick={() => { audioService.play('click'); setIsOpen(!isOpen); }} className={`w-36 h-56 border-4 border-[#2d3436] neo-shadow relative cursor-pointer rounded-2xl ${isOpen ? 'bg-blue-50' : 'bg-gray-100'}`}>
        <div className={`absolute inset-0 bg-white border-4 border-[#2d3436] rounded-xl transition-transform origin-left z-20 ${isOpen ? 'rotate-y-180 scale-x-[-1]' : ''}`}>
           <div className="absolute right-3 top-1/2 -translate-y-1/2 w-2 h-10 bg-gray-300 rounded-full border-2 border-[#2d3436]"></div>
        </div>
      </div>
      <div onClick={() => { audioService.play('click'); setScale(p => Math.max(config.minScale, p - config.shrinkStep)); }} style={{ transform: `scale(${scale})` }} className="text-7xl cursor-pointer">
        {SPRITES.animals.elephant}
      </div>
      {isOpen && scale <= config.minScale && (
         <button onClick={() => { audioService.play('win'); onWin(); }} className="px-6 py-3 bg-emerald-500 border-4 border-[#2d3436] text-white font-black neo-shadow animate-bounce rounded-xl">DONE!</button>
      )}
    </div>
  );
};

const HiddenObjectLevel: React.FC<LevelProps> = ({ config, onWin }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hiderPositions, setHiderPositions] = useState(config.hiders.map((h: any) => ({ x: h.x, y: h.y })));
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (dragIndex === null) return;
    const c = getRelativeCoords(e, containerRef.current);
    const newPos = [...hiderPositions];
    newPos[dragIndex] = { x: c.x - dragOffset.x, y: c.y - dragOffset.y };
    setHiderPositions(newPos);
  };

  const hiddenX = config.hiders[config.hiddenIndex].x + 30;
  const hiddenY = config.hiders[config.hiddenIndex].y + 30;

  return (
    <div ref={containerRef} className="relative h-full w-full bg-sky-100 touch-none overflow-hidden"
      onMouseMove={onMove} onTouchMove={onMove} onMouseUp={() => setDragIndex(null)} onTouchEnd={() => setDragIndex(null)}>
      
      {/* Скрытый объект */}
      <div 
        style={{ left: `${hiddenX}px`, top: `${hiddenY}px` }}
        onClick={() => { audioService.play('win'); onWin(); }}
        className="absolute text-5xl cursor-pointer hover:scale-125 transition-transform"
      >
        {SPRITES.objects[config.targetSprite as keyof typeof SPRITES.objects]}
      </div>

      {/* Прячущие объекты (облака) */}
      {hiderPositions.map((pos: any, idx: number) => (
        <div 
          key={idx}
          style={{ left: `${pos.x}px`, top: `${pos.y}px`, zIndex: 10 }}
          onMouseDown={(e) => { 
            audioService.play('click'); 
            const c = getRelativeCoords(e, containerRef.current);
            setDragOffset({ x: c.x - pos.x, y: c.y - pos.y });
            setDragIndex(idx); 
          }}
          className="absolute text-8xl cursor-grab select-none"
        >
          {SPRITES.objects.cloud}
        </div>
      ))}
    </div>
  );
};

export const LevelRenderer: React.FC<{levelId: number; onWin: () => void}> = ({ levelId, onWin }) => {
  const levelData = LEVELS.find(l => l.id === levelId);
  if (!levelData) return <div className="p-10 text-center font-black">Level not found</div>;

  const { type, config } = levelData as any;

  switch (type) {
    case 'choice': return <ChoiceLevel config={config} onWin={onWin} />;
    case 'drag_bridge': return <DragBridgeLevel config={config} onWin={onWin} />;
    case 'input': return <InputLevel config={config} onWin={onWin} />;
    case 'drag_sun': return <DragSunLevel config={config} onWin={onWin} />;
    case 'fridge_elephant': return <FridgeLevel config={config} onWin={onWin} />;
    case 'hidden_object': return <HiddenObjectLevel config={config} onWin={onWin} />;
    default: return <div className="p-10 text-center font-black">Unknown Level Type</div>;
  }
};
