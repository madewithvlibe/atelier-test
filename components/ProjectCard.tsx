'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

interface Project {
  id: number;
  title: string;
  location: string;
  year: string;
  category: string;
  image: string;
}

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [isRevealed, setIsRevealed] = useState(false);
  const [lines, setLines] = useState<Array<{ type: 'h' | 'v'; position: number; length: number }>>([]);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Generate random geometric lines
    const generatedLines: Array<{ type: 'h' | 'v'; position: number; length: number }> = [];
    const lineCount = Math.floor(Math.random() * 4) + 3; // 3-6 lines per image

    for (let i = 0; i < lineCount; i++) {
      const type: 'h' | 'v' = Math.random() > 0.5 ? 'h' : 'v';
      const position = Math.random() * 100;
      const length = Math.random() * 40 + 20; // 20-60% length

      generatedLines.push({ type, position, length });
    }

    setLines(generatedLines);
  }, []);

  const handleMouseDown = () => {
    setIsRevealed(true);
  };

  const handleMouseUp = () => {
    setIsRevealed(false);
  };

  const handleMouseLeave = () => {
    setIsRevealed(false);
  };

  const handleTouchStart = () => {
    setIsRevealed(true);
  };

  const handleTouchEnd = () => {
    setIsRevealed(false);
  };

  return (
    <div
      className="relative aspect-[4/5] overflow-hidden cursor-pointer group"
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Image */}
      <div className="absolute inset-0">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover grayscale"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      {/* Geometric Lines Overlay */}
      <div className="geometric-lines pointer-events-none z-10">
        {lines.map((line, index) => (
          <div
            key={index}
            className="line-overlay"
            style={{
              ...(line.type === 'h'
                ? {
                    top: `${line.position}%`,
                    left: `${(100 - line.length) / 2}%`,
                    width: `${line.length}%`,
                    height: '0.5px',
                  }
                : {
                    left: `${line.position}%`,
                    top: `${(100 - line.length) / 2}%`,
                    width: '0.5px',
                    height: `${line.length}%`,
                  }),
            }}
          />
        ))}
      </div>

      {/* Black Reveal Overlay */}
      <div
        className="reveal-overlay z-20"
        style={{
          opacity: isRevealed ? 0 : 0.7,
        }}
      />

      {/* Project Info */}
      <div className="absolute bottom-0 left-0 right-0 p-6 z-30 bg-gradient-to-t from-black/80 to-transparent">
        <div className="text-white">
          <h3 className="text-lg font-light tracking-widest mb-2">{project.title}</h3>
          <div className="flex items-center justify-between text-xs tracking-wider text-white/60">
            <span>{project.location}</span>
            <span>{project.year}</span>
          </div>
        </div>
      </div>

      {/* Hold to View Hint */}
      <div
        className="absolute inset-0 flex items-center justify-center z-40 transition-opacity duration-300 pointer-events-none"
        style={{
          opacity: isRevealed ? 0 : 1,
        }}
      >
        <div className="text-white text-xs tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          HOLD TO VIEW
        </div>
      </div>
    </div>
  );
}
