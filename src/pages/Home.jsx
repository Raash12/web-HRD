import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck } from 'lucide-react';
import { Button } from '../components/ui/button';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Luxury Hero Section */}
      <section className="relative w-full overflow-hidden bg-background">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.08] via-background to-background"></div>
        <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-primary/10 blur-3xl filter"></div>
        <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-80 h-80 rounded-full bg-blue-300/10 blur-3xl filter"></div>
        
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 md:pt-40 md:pb-32 lg:pt-48 lg:pb-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-2xl"
            >
              <span className="inline-block py-1.5 px-4 rounded-full bg-primary/10 text-primary font-bold text-xs tracking-widest uppercase mb-6 border border-primary/20 backdrop-blur-sm shadow-sm">
                Premium Eye Care & Eyewear
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1] text-slate-900">
                See the World <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500 pb-2">Clearly in Style.</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-lg leading-relaxed font-medium">
                Discover our exclusive collection of luxury frames and experience unparalleled optical clarity with state-of-the-art eye care.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/products">
                  <Button size="lg" className="h-14 px-8 text-base shadow-[0_8px_30px_rgb(30,58,138,0.3)] w-full sm:w-auto">
                    Explore Frames <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" size="lg" className="h-14 px-8 text-base border-slate-300 bg-white/50 backdrop-blur-sm w-full sm:w-auto hover:bg-slate-100">
                    Book Eye Test
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative aspect-square w-full rounded-[3rem] bg-gradient-to-tr from-slate-100 to-white border border-white/50 shadow-2xl flex items-center justify-center overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=800&q=80" 
                  alt="Premium Luxury Glasses" 
                  className="w-full h-full object-cover mix-blend-multiply opacity-95 transition-transform duration-1000 hover:scale-105"
                />
                
                {/* Floating Indicators */}
                <div className="absolute bottom-12 -left-8 bg-white/95 backdrop-blur-md px-6 py-4 rounded-2xl border border-slate-100 shadow-xl flex items-center gap-4 animate-in fade-in slide-in-from-bottom-10 delay-500 duration-1000 fill-mode-both">
                  <div className="bg-green-100/80 p-2.5 rounded-full"><ShieldCheck className="h-6 w-6 text-green-600" /></div>
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-900 leading-tight">UV Protection</span>
                    <span className="text-xs text-slate-500 font-medium">Certified Lenses</span>
                  </div>
                </div>

                <div className="absolute top-12 -right-8 bg-white/95 backdrop-blur-md px-6 py-4 rounded-2xl border border-slate-100 shadow-xl flex items-center gap-4 animate-in fade-in slide-in-from-top-10 delay-700 duration-1000 fill-mode-both">
                  <div className="bg-yellow-100/80 p-2.5 rounded-full"><Star className="h-6 w-6 text-yellow-600" /></div>
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-900 leading-tight">4.9/5 Rating</span>
                    <span className="text-xs text-slate-500 font-medium">1k+ Patient Reviews</span>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-border/60 bg-white shadow-[0_0_40px_-15px_rgba(0,0,0,0.05)] relative z-10">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center divide-x divide-slate-100">
            {[
              { number: "1000+", label: "Happy Customers" },
              { number: "5+", label: "Years Experience" },
              { number: "500+", label: "Premium Frames" },
              { number: "100%", label: "Satisfaction" }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col space-y-2 p-4">
                <span className="text-4xl md:text-5xl font-extrabold text-primary tracking-tight">{stat.number}</span>
                <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interstitial CTA */}
      <div className="py-32 bg-slate-50 border-b border-border/40 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542840410-3092f99611a3?ixlib=rb-4.0.3')] bg-cover bg-center opacity-5 mix-blend-luminosity"></div>
        <div className="container relative mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-8 text-slate-900">Find the perfect frame tailored for you.</h2>
          <Link to="/products">
            <Button size="lg" variant="outline" className="rounded-full shadow-sm text-base h-14 px-10 bg-white hover:bg-slate-50 border-slate-200">View Full Collection</Button>
          </Link>
        </div>
      </div>

    </div>
  );
}
