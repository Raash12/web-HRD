import React from 'react';
import { Dialog } from './ui/dialog';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import fallbackImg from '../assets/fallback.jpg';

export function ProductModal({ product, onClose }) {
  return (
    <Dialog open={!!product} onOpenChange={(open) => !open && onClose()}>
      {product && (
        <div className="flex flex-col md:flex-row h-full md:min-h-[500px] bg-white rounded-xl overflow-hidden relative">
          <div className="md:w-1/2 bg-slate-50 border-r border-slate-100 flex items-center justify-center relative p-8 md:p-12">
             <img 
               src={product.image} 
               alt={product.name} 
               className="w-full max-w-md mix-blend-multiply drop-shadow-xl object-contain relative z-10 hover:scale-105 transition-transform duration-500"
               onError={(e) => {
                 e.target.onerror = null;
                 e.target.src = fallbackImg;
               }}
             />
             <div className="absolute inset-0 bg-gradient-to-t from-slate-100 to-transparent opacity-50 z-0"></div>
          </div>
          <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white relative z-10">
             <div className="mb-2">
               <Badge variant="outline" className="mb-6 bg-slate-50 text-slate-500 border-slate-200 px-3 py-1 text-sm font-semibold">{product.category}</Badge>
               <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-4 leading-tight">{product.name}</h2>
               <p className="text-4xl font-black text-[#1e3a8a] mb-6">${product.price}</p>
             </div>
             <p className="text-slate-600 leading-relaxed text-lg mb-10 border-t border-slate-100 pt-6 font-medium">
               {product.desc}
             </p>
             <div className="mt-auto">
               <Button size="lg" className="w-full h-14 text-base font-bold bg-[#1e3a8a] hover:bg-[#1e3a8a]/90 text-white rounded-xl shadow-[0_4px_14px_0_rgba(30,58,138,0.39)] hover:shadow-lg transition-all active:scale-[0.98]">
                 Order Now
               </Button>
             </div>
          </div>
        </div>
      )}
    </Dialog>
  );
}
