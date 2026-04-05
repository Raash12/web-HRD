import React from 'react';
import { Accordion, AccordionItem } from '../components/ui/accordion';

export default function FAQ() {
  const faqs = [
    {
      q: "How often should I have my eyes tested?",
      a: "For optimal vision health, we recommend undergoing a comprehensive eye examination every one to two years depending on your age and risk factors."
    },
    {
      q: "Are your frames guaranteed authentic and high quality?",
      a: "Yes. Every frame we carry is 100% authentic, sourced directly from manufacturers, and meets our strict, premium quality standards."
    },
    {
      q: "Do your lenses come with a warranty?",
      a: "All our prescription lenses come with a standard 1-year warranty covering premium anti-glare coatings against manufacturing defects under normal use."
    },
    {
      q: "How can I get help selecting a frame?",
      a: "Our optical stylists provide complimentary one-on-one consultations to examine your face shape, prescription needs, and personal style to help you find the absolute perfect pair."
    }
  ];

  return (
    <div className="flex flex-col w-full pb-32 min-h-[calc(100vh-200px)] bg-slate-50/30">
      <section className="py-24 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Questions & Answers</h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-xl font-medium">
            Everything you need to know about our premium optical services and frames.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <Accordion>
          {faqs.map((faq, i) => (
            <AccordionItem key={i} title={faq.q} content={faq.a} />
          ))}
        </Accordion>
      </div>
    </div>
  );
}
