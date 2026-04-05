import React from 'react';
import Header from './Header';
import Footer from './Footer';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-1 animate-fade-in flex flex-col">
        {children}
      </main>
      <Footer />
    </div>
  );
}
