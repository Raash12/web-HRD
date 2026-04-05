import React from 'react';
import { Eye, Glasses, ZoomIn, Heart } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { motion } from 'framer-motion';

export default function Services() {
  const services = [
    {
      title: "Comprehensive Eye Exam",
      icon: Eye,
      description: "Advanced digital eye exams using modern technology to check for vision acuity and eye health, ensuring accurate prescriptions.",
    },
    {
      title: "Prescription Glasses",
      icon: Glasses,
      description: "Customized glasses crafted exactly to your prescription using high-quality lenses that offer UV protection and anti-glare.",
    },
    {
      title: "Contact Lenses",
      icon: ZoomIn,
      description: "A wide selection of daily, weekly, and monthly contact lenses tailored for ultimate comfort and vision clarity.",
    },
    {
      title: "Frame Styling",
      icon: Heart,
      description: "Personalized styling consultation to find the perfect frame complementing your facial features and lifestyle.",
    }
  ];

  return (
    <div className="flex flex-col w-full pb-32">
      <section className="bg-slate-50 border-b py-24 text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">Our Services.</h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-xl font-medium">
            Experience world-class eye care with our highly trained optometrists and cutting-edge optical technology.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-20 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              key={i}
            >
              <Card className="h-full hover:-translate-y-1 transition-all duration-500 border-slate-200">
                <CardHeader className="pb-4">
                  <div className="bg-slate-50 border w-16 h-16 rounded-2xl flex items-center justify-center mb-4">
                    <service.icon className="h-8 w-8 text-primary" strokeWidth={1.5} />
                  </div>
                  <CardTitle className="text-2xl font-bold text-slate-900">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col pt-2">
                  <p className="text-slate-500 leading-relaxed text-lg flex-grow mb-8 font-medium">
                    {service.description}
                  </p>
                  <Button variant="ghost" className="w-fit font-bold text-primary hover:bg-slate-50 pl-0">
                    Book Appointment <span className="ml-2">→</span>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
