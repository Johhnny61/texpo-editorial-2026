import React from 'react';
import { Button } from '@/components/ui/button';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="container mx-auto px-6 text-center z-10">
        <div className="max-w-6xl mx-auto animate-fade-in-up">
          {/* Main Headline */}
          <h1 className="texpo-hero-title mb-8 leading-none">
            <span className="block">Главная</span>
            <span className="block text-primary">международная</span>
            <span className="block">выставка моды</span>
            <span className="block">и текстиля</span>
            <span className="block text-accent font-light text-base mt-4 tracking-[0.3em] uppercase">
              в Центральной Азии
            </span>
          </h1>
          
          {/* Subtitle */}
          <div className="mb-12 space-y-2">
            <p className="texpo-body text-foreground/60 font-light text-2xl">
              Бишкек
            </p>
            <p className="texpo-body text-primary font-medium text-3xl">
              26–28 сентября 2025
            </p>
          </div>
          
          {/* CTA Button */}
          <div className="animate-pulse-scale">
            <Button 
              variant="hero"
              size="lg"
            >
              Забронировать стенд
            </Button>
          </div>
        </div>
      </div>
      
      {/* Geometric accent lines */}
      <div className="absolute left-0 top-1/2 w-32 h-0.5 bg-primary opacity-30 animate-float"></div>
      <div className="absolute right-0 top-1/3 w-24 h-0.5 bg-accent opacity-40 animate-float" style={{ animationDelay: '1s' }}></div>
    </section>
  );
};

export default Hero;