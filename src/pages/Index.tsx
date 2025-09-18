import React from 'react';
import CustomCursor from '@/components/CustomCursor';
import AbstractShapes from '@/components/AbstractShapes';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import BentoGrid from '@/components/BentoGrid';

const Index: React.FC = () => {
  return (
    <main className="relative min-h-screen bg-background">
      {/* Custom Cursor */}
      <CustomCursor />
      
      {/* 3D Abstract Shapes */}
      <AbstractShapes />
      
      {/* Header */}
      <Header />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Exhibitors Grid */}
      <BentoGrid />
      
      {/* Footer */}
      <footer className="py-24 border-t border-border/10 bg-secondary/30">
        <div className="container mx-auto px-6 text-center">
          <div className="mb-8">
            <h3 className="text-3xl font-black mb-4">TEXPO V</h3>
            <p className="texpo-body text-foreground/60 max-w-2xl mx-auto">
              Международная выставка моды и текстиля в Центральной Азии. 
              Объединяем производителей, дистрибьюторов и розничных торговцев.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 mb-8 text-sm text-foreground/50">
            <span>Бишкек, Кыргызстан</span>
            <span>26–28 сентября 2025</span>
            <span>Выставочный центр "Ала-Арча"</span>
          </div>
          
          <div className="text-xs text-foreground/30">
            © 2025 TEXPO. Все права защищены.
          </div>
        </div>
      </footer>
    </main>
  );
};

export default Index;