import React from 'react';

interface ExhibitorCard {
  id: number;
  company: string;
  country: string;
  description: string;
  category: string;
  size: 'normal' | 'large' | 'wide' | 'tall';
}

const BentoGrid: React.FC = () => {
  const exhibitors: ExhibitorCard[] = [
    {
      id: 1,
      company: "Textile Innovations",
      country: "Германия",
      description: "Инновационные решения для текстильной промышленности",
      category: "Оборудование",
      size: "large"
    },
    {
      id: 2,
      company: "Fashion Forward",
      country: "Италия", 
      description: "Премиальные ткани и дизайнерские решения",
      category: "Ткани",
      size: "normal"
    },
    {
      id: 3,
      company: "Asia Textile Group",
      country: "Китай",
      description: "Массовое производство высококачественных тканей",
      category: "Производство",
      size: "wide"
    },
    {
      id: 4,
      company: "Eco Materials",
      country: "Турция",
      description: "Экологичные материалы для устойчивой моды",
      category: "Эко-материалы",
      size: "tall"
    },
    {
      id: 5,
      company: "Digital Print Pro",
      country: "Корея",
      description: "Цифровая печать на текстиле",
      category: "Технологии",
      size: "normal"
    },
    {
      id: 6,
      company: "Luxury Fabrics",
      country: "Франция",
      description: "Эксклюзивные ткани для haute couture",
      category: "Премиум",
      size: "normal"
    }
  ];

  const getSizeClasses = (size: string) => {
    switch (size) {
      case 'large':
        return 'bento-large';
      case 'wide':
        return 'bento-wide';
      case 'tall':
        return 'bento-tall';
      default:
        return '';
    }
  };

  return (
    <section className="py-24 px-6">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl font-black mb-6">Участники</h2>
          <p className="texpo-body text-foreground/60 max-w-2xl mx-auto">
            Более 200 компаний из 30 стран представят свои последние разработки и решения
          </p>
        </div>

        {/* Bento Grid */}
        <div className="bento-grid max-w-7xl mx-auto">
          {exhibitors.map((exhibitor, index) => (
            <div
              key={exhibitor.id}
              className={`
                texpo-card-hover glass-card p-8 rounded-lg
                ${getSizeClasses(exhibitor.size)}
                animate-fade-in-up
              `}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Category Badge */}
              <div className="inline-block mb-4">
                <span className="text-xs uppercase tracking-wider font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                  {exhibitor.category}
                </span>
              </div>
              
              {/* Company Name */}
              <h3 className="text-2xl font-bold mb-2 text-foreground">
                {exhibitor.company}
              </h3>
              
              {/* Country */}
              <p className="text-accent font-medium mb-4">
                {exhibitor.country}
              </p>
              
              {/* Description */}
              <p className="texpo-body text-foreground/70 leading-relaxed">
                {exhibitor.description}
              </p>
              
              {/* Stats (placeholder) */}
              <div className="mt-6 pt-6 border-t border-border/20">
                <div className="flex justify-between items-center text-sm text-foreground/50">
                  <span>Стенд: {exhibitor.id}A-{20 + exhibitor.id}</span>
                  <span>Зал {Math.ceil(exhibitor.id / 3)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;