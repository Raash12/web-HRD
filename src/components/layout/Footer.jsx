import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png';

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-20 pb-10 text-slate-600">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          
          <div className="md:col-span-1 space-y-6">
            <Link to="/" className="flex items-center gap-4">
              <div className="h-10 w-10 md:h-12 md:w-12 block">
                <img src={logo} alt="Horseed Logo" className="w-full h-full object-contain mix-blend-multiply" />
              </div>
              <span className="font-extrabold text-2xl text-[#1e3a8a] tracking-tight">HORSEED</span>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed font-semibold">
              A premium optical experience curating luxury frames and unmatched personalized eye care.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-[#1e3a8a] mb-6 tracking-tight text-lg">Company</h3>
            <ul className="space-y-4 text-sm font-semibold">
              <li><Link to="/about" className="hover:text-[#1e3a8a] transition-colors text-slate-500">About Us</Link></li>
              <li><Link to="/services" className="hover:text-[#1e3a8a] transition-colors text-slate-500">Services</Link></li>
              <li><Link to="/contact" className="hover:text-[#1e3a8a] transition-colors text-slate-500">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-[#1e3a8a] mb-6 tracking-tight text-lg">Resources</h3>
            <ul className="space-y-4 text-sm font-semibold">
              <li><Link to="/products" className="hover:text-[#1e3a8a] transition-colors text-slate-500">Optical Collection</Link></li>
              <li><Link to="/faq" className="hover:text-[#1e3a8a] transition-colors text-slate-500">FAQ</Link></li>
              <li><Link to="/services" className="hover:text-[#1e3a8a] transition-colors text-slate-500">Eye Exams</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-[#1e3a8a] mb-6 tracking-tight text-lg">Socials</h3>
            <ul className="space-y-4 text-sm font-semibold text-slate-500">
              <li><a href="#" className="hover:text-[#1e3a8a] transition-colors flex items-center gap-2">Instagram ↗</a></li>
              <li><a href="#" className="hover:text-[#1e3a8a] transition-colors flex items-center gap-2">Facebook ↗</a></li>
              <li><a href="#" className="hover:text-[#1e3a8a] transition-colors flex items-center gap-2">Twitter ↗</a></li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row items-center justify-between text-xs font-bold text-slate-400">
          <p>&copy; {new Date().getFullYear()} Horseed Watch & Optical. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-[#1e3a8a] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#1e3a8a] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
