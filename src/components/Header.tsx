import React from 'react';

const Header: React.FC = () => {
  const menuItems = [
    'About',
    'Exhibitors', 
    'Visitors',
    'Program',
    'Contact'
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border/10">
      <div className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="texpo-hero-title text-2xl font-black tracking-tight">
            TEXPO
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-12">
            {menuItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="texpo-body text-foreground/80 hover:text-primary transition-colors duration-300 font-light tracking-wide"
              >
                {item}
              </a>
            ))}
          </nav>
          
          {/* Mobile menu button */}
          <button className="md:hidden p-2">
            <div className="w-6 h-0.5 bg-foreground mb-1"></div>
            <div className="w-6 h-0.5 bg-foreground mb-1"></div>
            <div className="w-6 h-0.5 bg-foreground"></div>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;