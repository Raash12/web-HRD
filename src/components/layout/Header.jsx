import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { Button } from '../ui/button';
import { Sheet } from '../ui/sheet';
import { cn } from '../../lib/utils';
import logo from '../../assets/logo.png';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between h-20">
          
          <Link to="/" className="flex items-center gap-4 group">
            <div className="h-10 w-10 md:h-12 md:w-12 bg-white rounded flex items-center justify-center p-1 transition-transform group-hover:scale-105">
              <img src={logo} alt="Horseed Logo" className="h-full w-full object-contain mix-blend-multiply" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-extrabold text-xl md:text-2xl tracking-tight text-[#1e3a8a]">HORSEED</span>
              <span className="text-[0.65rem] md:text-xs font-bold text-slate-500 uppercase tracking-widest hidden sm:block">Optical Store</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-sm font-semibold transition-colors hover:text-[#1e3a8a]",
                  location.pathname === link.path ? "text-[#1e3a8a]" : "text-slate-600"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Button className="ml-4 bg-[#1e3a8a] text-white hover:bg-[#1e3a8a]/90 font-bold rounded-xl px-6 h-11 shadow-sm" size="default">
              Book Appointment
            </Button>
          </nav>

          {/* Mobile Nav Button */}
          <button
            className="lg:hidden p-2 text-slate-600 hover:text-[#1e3a8a] transition-colors"
            onClick={() => setIsMenuOpen(true)}
          >
            <Menu className="h-7 w-7" />
          </button>
        </div>
      </div>

      <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
        <div className="flex flex-col gap-6 mt-6 bg-white shrink">
          <div className="flex items-center gap-4 mb-4 pb-6 border-b border-slate-100">
             <div className="h-12 w-12 bg-white flex items-center justify-center">
               <img src={logo} alt="Logo" className="w-full h-full object-contain mix-blend-multiply" />
             </div>
             <span className="font-extrabold text-2xl text-[#1e3a8a] tracking-tight">HORSEED</span>
          </div>
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={cn(
                  "block px-4 py-3 rounded-xl text-lg font-bold transition-all",
                  location.pathname === link.path
                    ? "bg-[#1e3a8a]/10 text-[#1e3a8a]"
                    : "text-slate-600 hover:bg-slate-50 hover:text-[#1e3a8a]"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="mt-auto pt-8 border-t border-slate-100">
            <Button size="lg" className="w-full bg-[#1e3a8a] hover:bg-[#1e3a8a]/90 text-white rounded-xl h-14 font-extrabold text-base border-none shadow-sm" onClick={() => setIsMenuOpen(false)}>Book Appointment</Button>
          </div>
        </div>
      </Sheet>
    </header>
  );
}
