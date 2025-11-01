import { useState, useEffect } from 'react';

interface MarqueeTextProps {
  texts: string[];
  interval?: number;
}

const MarqueeText = ({ texts, interval = 3000 }: MarqueeTextProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % texts.length);
    }, interval);

    return () => clearInterval(timer);
  }, [texts.length, interval]);

  return (
    <div className="relative h-12 overflow-hidden">
      {texts.map((text, index) => (
        <div
          key={index}
          className={`absolute inset-0 flex items-center justify-center transition-all duration-500 text-xl md:text-2xl font-semibold text-primary ${
            index === currentIndex
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
        >
          {text}
        </div>
      ))}
    </div>
  );
};

export default MarqueeText;
