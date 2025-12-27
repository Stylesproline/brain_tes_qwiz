
import React, { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
}

export const FireworkEffect: React.FC = () => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const colors = ['#f59e0b', '#ef4444', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899'];

  useEffect(() => {
    const newParticles: Particle[] = [];
    const particleCount = 40;

    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 * i) / particleCount + Math.random() * 0.5;
      const distance = 100 + Math.random() * 200;
      newParticles.push({
        id: i,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 8 + Math.random() * 8
      });
    }
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[60] flex items-center justify-center">
      <div className="relative">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full animate-particle"
            style={{
              backgroundColor: p.color,
              width: `${p.size}px`,
              height: `${p.size}px`,
              '--tw-translate-x': `${p.x}px`,
              '--tw-translate-y': `${p.y}px`,
            } as React.CSSProperties}
          />
        ))}
      </div>
    </div>
  );
};
