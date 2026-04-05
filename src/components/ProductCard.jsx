import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import fallbackImg from '../assets/fallback.jpg';

export function ProductCard({ product, onClick }) {
  return (
    <Card 
      className="group cursor-pointer border border-slate-200 overflow-hidden bg-white hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#1e3a8a]/10 hover:border-slate-300 transition-all duration-300 rounded-xl flex flex-col h-full" 
      onClick={() => onClick(product)}
    >
      <div className="relative bg-slate-50 aspect-[4/3] flex items-center justify-center p-8 border-b border-slate-100">
        {product.badge && (
          <div className="absolute top-4 right-4 z-10">
            <Badge variant={product.badge === 'Premium' || product.badge === 'New' ? 'default' : 'secondary'} className="px-3 py-1 font-bold tracking-wide shadow-sm bg-[#1e3a8a] text-white hover:bg-[#1e3a8a]/90">
              {product.badge}
            </Badge>
          </div>
        )}
        <img 
          src={product.image} 
          alt={product.name} 
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = fallbackImg;
          }}
          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-700"
        />
      </div>
      <CardContent className="p-6 flex-grow flex flex-col justify-between bg-white">
        <div className="flex flex-col mb-3">
          <h3 className="font-bold text-lg text-slate-900 leading-tight mb-2 line-clamp-2">{product.name}</h3>
          <span className="font-extrabold text-[#1e3a8a] text-2xl">${product.price}</span>
        </div>
        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-auto pt-2 border-t border-slate-100">{product.category}</span>
      </CardContent>
    </Card>
  );
}
