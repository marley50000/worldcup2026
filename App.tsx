
import React, { useState } from 'react';
import SlotCounter from './components/SlotCounter';
import FeeCard from './components/FeeCard';
import ConciergeChat from './components/ConciergeChat';
import { FEES, STEPS } from './constants';

const App: React.FC = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="min-h-screen selection:bg-sky-500 selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 px-6 py-4 flex justify-between items-center glass-morphism border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 bg-sky-600 rounded-lg flex items-center justify-center">
            <i className="fas fa-globe-americas text-white"></i>
          </div>
          <span className="font-space font-black text-xl tracking-tighter uppercase">Elite2026</span>
        </div>
        <div className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest text-slate-400">
          <a href="#fees" className="hover:text-sky-400 transition-colors">Fees</a>
          <a href="#process" className="hover:text-sky-400 transition-colors">Process</a>
          <a href="#apply" className="hover:text-sky-400 transition-colors text-sky-500">Apply Now</a>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          className="bg-sky-600 hover:bg-sky-500 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all shadow-lg shadow-sky-600/20"
        >
          Secure Slot
        </button>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-sky-600/10 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px] -z-10 -translate-x-1/2 translate-y-1/2"></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse"></span>
              <span className="text-[10px] uppercase font-black tracking-widest text-sky-400">Limited Capacity: 50 Global Citizens</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-[1.1] font-space mb-6">
              Experience the <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-500">World Cup</span> from the VIP Lens.
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed mb-8 max-w-xl">
              We provide an exclusive visa-securing service for the 2026 FIFA World Cup. No stress, no rejection risks—just football. Our responsibility is your entry.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => setShowForm(true)}
                className="px-8 py-4 bg-white text-slate-900 font-bold rounded-2xl flex items-center justify-center gap-2 hover:scale-105 transition-transform"
              >
                Apply for Slot <i className="fas fa-arrow-right"></i>
              </button>
              <div className="flex items-center gap-3 px-6 py-4 rounded-2xl border border-slate-800 bg-slate-900/40">
                <i className="fas fa-shield-alt text-sky-400 text-xl"></i>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-500">Guaranteed</p>
                  <p className="text-xs font-bold text-slate-100">Visa Focused Service</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center lg:justify-end animate-float">
            <SlotCounter />
          </div>
        </div>
      </header>

      {/* Fee Section */}
      <section id="fees" className="py-20 px-6 bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black font-space mb-4">Transparent Pricing</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Elite service demands clear commitments. Here is exactly how your journey is financed.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {FEES.map((fee, idx) => (
              <FeeCard key={idx} fee={fee} isHighlight={fee.label.includes("Visa")} />
            ))}
          </div>

          <div className="mt-12 p-8 rounded-3xl bg-sky-900/10 border border-sky-500/20 text-center max-w-4xl mx-auto">
            <h3 className="text-xl font-bold mb-2">Our One Commitment</h3>
            <p className="text-slate-400 italic">"The organization's ONLY responsibility is to process and secure your visa for travel to the FIFA World Cup 2026. Flights, tickets, and lodging remain the traveler's choice."</p>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <img src="https://picsum.photos/seed/stadium2026/800/600" alt="Stadium" className="rounded-3xl shadow-2xl border border-white/5 grayscale hover:grayscale-0 transition-all duration-700" />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-5xl font-black font-space mb-8">Four Steps to Victory</h2>
              <div className="space-y-6">
                {STEPS.map((step) => (
                  <div key={step.id} className="flex gap-6 p-4 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                    <div className="h-12 w-12 flex-shrink-0 bg-sky-600/20 rounded-xl flex items-center justify-center border border-sky-500/20">
                      <i className={`fas ${step.icon} text-sky-400`}></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">{step.id}. {step.title}</h4>
                      <p className="text-sm text-slate-400 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / CTA */}
      <footer className="py-20 px-6 bg-slate-900 border-t border-white/5 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="h-16 w-16 bg-sky-600 rounded-2xl mx-auto flex items-center justify-center mb-8 shadow-2xl">
            <i className="fas fa-trophy text-3xl text-white"></i>
          </div>
          <h2 className="text-4xl font-black font-space mb-6 uppercase tracking-tighter">Ready for North America?</h2>
          <p className="text-slate-400 mb-8">50 Slots are disappearing fast. Secure your visa processing partnership today and watch the game of a lifetime.</p>
          <button 
            onClick={() => setShowForm(true)}
            className="px-12 py-5 bg-sky-600 hover:bg-sky-500 rounded-2xl font-bold text-lg uppercase tracking-widest transition-all shadow-xl shadow-sky-600/20"
          >
            Start Application (GHS 300)
          </button>
          
          <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="font-space font-black text-lg tracking-tighter uppercase">Elite2026</span>
              <span className="text-xs text-slate-500">© 2026 World Cup Logistics Ltd.</span>
            </div>
            <div className="flex gap-6">
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><i className="fab fa-twitter"></i></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><i className="fab fa-instagram"></i></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><i className="fab fa-linkedin"></i></a>
            </div>
          </div>
        </div>
      </footer>

      {/* Application Modal (Simple Placeholder) */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-slate-900 w-full max-w-xl rounded-3xl border border-white/10 p-8 shadow-2xl relative">
            <button onClick={() => setShowForm(false)} className="absolute top-6 right-6 text-slate-500 hover:text-white">
              <i className="fas fa-times text-xl"></i>
            </button>
            <h2 className="text-2xl font-black font-space mb-2">Slot Application</h2>
            <p className="text-sm text-slate-400 mb-6 uppercase tracking-widest font-bold">Step 1: Reservation Details</p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Full Legal Name</label>
                <input type="text" className="w-full bg-slate-800 border border-white/5 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="As seen on passport" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Email Address</label>
                <input type="email" className="w-full bg-slate-800 border border-white/5 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="you@example.com" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Country of Origin</label>
                <select className="w-full bg-slate-800 border border-white/5 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500">
                  <option>Select your location...</option>
                  <option>Ghana</option>
                  <option>Nigeria</option>
                  <option>South Africa</option>
                  <option>United Kingdom</option>
                  <option>United States</option>
                </select>
              </div>
              
              <div className="p-4 rounded-xl bg-sky-500/5 border border-sky-500/20">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold uppercase text-slate-400">Application Fee</span>
                  <span className="font-black text-sky-400">GHS 300</span>
                </div>
                <p className="text-[10px] text-slate-500 leading-tight">This fee is non-refundable and initiates your background medical and document preparation phase.</p>
              </div>

              <button className="w-full py-4 bg-sky-600 hover:bg-sky-500 rounded-xl font-bold uppercase tracking-widest transition-all mt-4">
                Proceed to Payment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive AI Chat */}
      <ConciergeChat />
    </div>
  );
};

export default App;
