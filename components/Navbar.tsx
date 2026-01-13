
import React, { useState, useEffect } from 'react';
import { Menu, X, Cpu } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-900 py-4' : 'bg-transparent py-8'
    }`}>
      <div className="max-w-5xl mx-auto px-6 flex justify-between items-center">
        <div 
          className="flex items-center gap-2 group cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <Cpu className="text-sky-400 w-6 h-6 group-hover:rotate-90 transition-transform duration-500" />
          <span className="text-xl font-bold tracking-widest uppercase">ミドシーコイン</span>
        </div>

        <div className="hidden md:flex items-center gap-10">
          <a 
            href="#home" 
            onClick={(e) => handleLinkClick(e, 'home')}
            className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
          >
            Home
          </a>
          <a 
            href="#company" 
            onClick={(e) => handleLinkClick(e, 'company')}
            className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
          >
            Company
          </a>
          <a 
            href="#contact" 
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
          >
            Contact
          </a>
        </div>

        <button className="md:hidden text-slate-300" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-slate-950 border-b border-slate-900 p-8 flex flex-col gap-6 animate-in fade-in slide-in-from-top-2">
          <a href="#home" className="text-lg" onClick={(e) => handleLinkClick(e, 'home')}>Home</a>
          <a href="#company" className="text-lg" onClick={(e) => handleLinkClick(e, 'company')}>Company</a>
          <a href="#contact" className="text-lg" onClick={(e) => handleLinkClick(e, 'contact')}>Contact</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
