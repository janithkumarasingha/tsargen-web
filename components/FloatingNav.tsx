import React, { useState } from 'react';
import { Mail, Info, X } from 'lucide-react';

export const FloatingNav: React.FC = () => {
  const [modalOpen, setModalOpen] = useState<'contact' | 'about' | null>(null);

  const buttonClass = "group relative flex items-center justify-center w-12 h-12 md:w-14 md:h-14 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-white hover:text-black transition-all duration-300 shadow-lg mb-4 md:mb-4";

  return (
    <>
      <div className="fixed right-4 bottom-8 md:right-6 md:top-1/2 md:-translate-y-1/2 md:bottom-auto z-50 flex flex-col-reverse md:flex-col gap-2">
        
        {/* Contact Us */}
        <div className="relative group">
            <button 
                onClick={() => setModalOpen('contact')}
                className={buttonClass}
                aria-label="Contact Us"
            >
            <Mail size={24} />
            </button>
            <span className="hidden md:block absolute right-full top-1/2 -translate-y-1/2 mr-4 px-3 py-1 bg-white text-black text-xs font-bold uppercase rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
                Contact Us
            </span>
        </div>

        {/* About Us */}
        <div className="relative group">
            <button 
                onClick={() => setModalOpen('about')}
                className={buttonClass}
                aria-label="About Us"
            >
            <Info size={24} />
            </button>
            <span className="hidden md:block absolute right-full top-1/2 -translate-y-1/2 mr-4 px-3 py-1 bg-white text-black text-xs font-bold uppercase rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
                About Us
            </span>
        </div>
      </div>

      {/* Modal Overlay */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-white text-black w-full max-w-md rounded-2xl p-8 relative shadow-2xl animate-fade-in-up">
            <button 
              onClick={() => setModalOpen(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black transition-colors"
            >
              <X size={24} />
            </button>

            {modalOpen === 'about' ? (
              <div>
                <h3 className="text-3xl font-bold font-serif mb-4 text-brand-dark">About TSARGEN</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  TSARGEN is a conglomerate dedicated to turning ideas into reality. From cutting-edge software solutions at Felo Global to educational resources via Ceylon Books and IT GURA, we bridge the gap between innovation and accessibility.
                </p>
                <div className="h-1 w-20 bg-brand-gold"></div>
              </div>
            ) : (
              <div>
                <h3 className="text-3xl font-bold font-serif mb-4 text-brand-dark">Contact Us</h3>
                <p className="text-gray-600 mb-6">
                  Ready to collaborate? Reach out to our headquarters.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3 text-gray-700">
                    <Mail size={18} className="text-brand-gold" />
                    <a href="mailto:info@tsargen.com" className="hover:underline">info@tsargen.com</a>
                  </li>
                  <li className="flex items-center gap-3 text-gray-700">
                    <div className="w-4 h-4 rounded-full bg-green-500 animate-pulse"></div>
                    <span>Open for new partnerships</span>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};