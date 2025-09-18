import React, { useEffect, useState } from 'react';

const AbstractShapes: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePosition({ x, y });
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    document.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const shapes = [
    { id: 1, size: 120, left: '10%', top: '20%', delay: 0 },
    { id: 2, size: 80, left: '80%', top: '15%', delay: 0.2 },
    { id: 3, size: 150, left: '75%', top: '60%', delay: 0.4 },
    { id: 4, size: 100, left: '15%', top: '70%', delay: 0.6 },
    { id: 5, size: 60, left: '50%', top: '80%', delay: 0.8 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {shapes.map((shape) => (
        <div
          key={shape.id}
          className="abstract-shape abstract-rectangle absolute opacity-10"
          style={{
            width: `${shape.size}px`,
            height: `${shape.size * 0.6}px`,
            left: shape.left,
            top: shape.top,
            transform: `
              rotateX(${mousePosition.y + scrollY * 0.1}deg) 
              rotateY(${mousePosition.x + scrollY * 0.05}deg)
              translateZ(${Math.sin(scrollY * 0.01 + shape.delay) * 50}px)
            `,
            transitionDelay: `${shape.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

export default AbstractShapes;