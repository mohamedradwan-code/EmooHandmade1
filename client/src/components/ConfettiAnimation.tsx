import React, { useEffect, useState } from "react";

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  speedX: number;
  speedY: number;
  rotation: number;
  rotationSpeed: number;
  type: 'confetti' | 'heart' | 'star' | 'balloon';
}

export function ConfettiAnimation() {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Generate confetti pieces with wedding theme
    const pieces: ConfettiPiece[] = [];
    const colors = ["#FF6900", "#FFD700", "#FF69B4", "#FFC0CB", "#E6E6FA", "#FF4500", "#32CD32"];
    const types: ('confetti' | 'heart' | 'star' | 'balloon')[] = ['confetti', 'heart', 'star', 'balloon'];
    
    for (let i = 0; i < 80; i++) {
      pieces.push({
        id: i,
        x: Math.random() * window.innerWidth,
        y: -Math.random() * 200 - 10,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 12 + 6,
        speedX: (Math.random() - 0.5) * 4,
        speedY: Math.random() * 4 + 1,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 8,
        type: types[Math.floor(Math.random() * types.length)],
      });
    }
    
    setConfetti(pieces);

    // Animation loop
    const animateConfetti = () => {
      setConfetti(prevConfetti => 
        prevConfetti.map(piece => ({
          ...piece,
          x: piece.x + piece.speedX,
          y: piece.y + piece.speedY,
          rotation: piece.rotation + piece.rotationSpeed,
        })).filter(piece => piece.y < window.innerHeight + 100)
      );
    };

    const interval = setInterval(animateConfetti, 16); // ~60fps

    // Hide confetti after 8 seconds
    const hideTimer = setTimeout(() => {
      setIsVisible(false);
    }, 8000);

    return () => {
      clearInterval(interval);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!isVisible || confetti.length === 0) return null;

  const renderShape = (piece: ConfettiPiece) => {
    const style = {
      left: `${piece.x}px`,
      top: `${piece.y}px`,
      transform: `rotate(${piece.rotation}deg)`,
      opacity: 0.9,
      fontSize: `${piece.size}px`,
      color: piece.color,
    };

    switch (piece.type) {
      case 'heart':
        return <div key={piece.id} className="absolute" style={style}>💖</div>;
      case 'star':
        return <div key={piece.id} className="absolute" style={style}>⭐</div>;
      case 'balloon':
        return <div key={piece.id} className="absolute" style={style}>🎈</div>;
      default:
        return (
          <div
            key={piece.id}
            className="absolute rounded-sm"
            style={{
              ...style,
              width: `${piece.size}px`,
              height: `${piece.size}px`,
              backgroundColor: piece.color,
            }}
          />
        );
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {confetti.map(renderShape)}
    </div>
  );
}