import React from 'react';
import { Shield, Target, Flag } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="flex flex-col w-full pb-32">
      
      {/* Premium Split Layout Header */}
      <section className="bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex flex-col lg:flex-row items-center border-b border-border/60 pb-20 pt-20">
            <div className="lg:w-1/2 lg:pr-16 mb-12 lg:mb-0">
              <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 mb-8 tracking-tight leading-[1.1]">
                Vision <br/>Redefined.
              </h1>
              <p className="text-xl text-slate-500 leading-relaxed font-medium">
                Established in Mogadishu, Somalia, Horseed Watch & Optical is dedicated to providing completely uncompromising high-quality eye care services alongside meticulously stylish optical products. 
              </p>
            </div>
            <div className="lg:w-1/2 w-full">
               <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/3] shadow-lg bg-slate-100">
                 <img src="https://images.unsplash.com/photo-1542840410-3092f99611a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Clinic Office" className="object-cover w-full h-full mix-blend-multiply" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Goals */}
      <section className="py-24 bg-slate-50/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid md:grid-cols-3 gap-12">
            
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once:true }} transition={{ delay:0.1 }} className="flex flex-col group">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 w-16 h-16 flex items-center justify-center mb-6 transition-transform">
                <Flag className="h-8 w-8 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Our Mission</h3>
              <p className="text-slate-500 leading-relaxed text-lg font-medium">
                To provide extraordinarily high-quality eye care services and stylish premium optical products that sustainably improve our customers' vision and lifestyle.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once:true }} transition={{ delay:0.2 }} className="flex flex-col group">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 w-16 h-16 flex items-center justify-center mb-6 transition-transform">
                <Target className="h-8 w-8 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Our Vision</h3>
              <p className="text-slate-500 leading-relaxed text-lg font-medium">
                To become the undisputed leading premium optical and eye care center in Somalia, highly recognized for unyielding quality, patient care, and modern aesthetics.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once:true }} transition={{ delay:0.3 }} className="flex flex-col group">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 w-16 h-16 flex items-center justify-center mb-6 transition-transform">
                <Shield className="h-8 w-8 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Our Goals</h3>
              <ul className="space-y-4 text-slate-500 text-lg font-medium">
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary block"></span> Deliver superb patient care</li>
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary block"></span> Provide modern optical solutions</li>
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary block"></span> Ensure full customer satisfaction</li>
              </ul>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}
