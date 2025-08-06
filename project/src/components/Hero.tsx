import React from 'react';
import { ArrowRight, Shield, Clock, Award } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A1A] via-gray-800 to-[#1A1A1A]">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#1DBF73] to-transparent"></div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Excelență în<br />
          <span className="text-[#1DBF73]">vopsitorie</span> și<br />
          reparații auto
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          AVG GARAGE – Servicii premium, tehnologie modernă, rezultate impecabile.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button
            onClick={() => scrollToSection('servicii')}
            className="px-8 py-4 border-2 border-[#1DBF73] text-[#1DBF73] hover:bg-[#1DBF73] hover:text-white transition-all duration-300 font-semibold rounded-lg flex items-center justify-center group"
          >
            Află mai multe
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="px-8 py-4 bg-[#1DBF73] text-white hover:bg-[#17a863] transition-all duration-300 font-semibold rounded-lg shadow-lg hover:shadow-xl"
          >
            Programează o vizită
          </button>
        </div>

        {/* Feature highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="flex flex-col items-center text-white">
            <Shield className="h-12 w-12 text-[#1DBF73] mb-3" />
            <h3 className="font-semibold mb-2">Calitate Garantată</h3>
            <p className="text-sm text-gray-300 text-center">Materiale premium și rezultate de durată</p>
          </div>
          <div className="flex flex-col items-center text-white">
            <Clock className="h-12 w-12 text-[#1DBF73] mb-3" />
            <h3 className="font-semibold mb-2">Livrare la Timp</h3>
            <p className="text-sm text-gray-300 text-center">Respectăm întotdeauna termenele convenite</p>
          </div>
          <div className="flex flex-col items-center text-white">
            <Award className="h-12 w-12 text-[#1DBF73] mb-3" />
            <h3 className="font-semibold mb-2">Experiență Dovedită</h3>
            <p className="text-sm text-gray-300 text-center">Ani de experiență în domeniu</p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;