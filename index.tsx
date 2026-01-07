
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import { GoogleGenAI } from "@google/genai";

// --- Constants & Types ---

const TOTAL_SLOTS = 250;
const TOURNAMENT_START = new Date('2026-06-11T00:00:00');
const SUPPORT_NUMBER = "+233551389510";

const HOST_CITIES = [
  { 
    name: "New York/NJ", 
    country: "USA", 
    stadium: "MetLife Stadium", 
    capacity: "82,500",
    img: "https://upload.wikimedia.org/wikipedia/commons/4/46/New_Meadowlands_Stadium_Mezz_Corner.jpg" 
  },
  { 
    name: "Mexico City", 
    country: "Mexico", 
    stadium: "Estadio Azteca", 
    capacity: "87,523",
    img: "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?auto=format&fit=crop&q=80&w=1200" 
  },
  { 
    name: "Toronto", 
    country: "Canada", 
    stadium: "BMO Field", 
    capacity: "30,000",
    img: "https://upload.wikimedia.org/wikipedia/commons/d/dd/Bmo_Field_2016_East_Stand.jpg" 
  },
  { 
    name: "Los Angeles", 
    country: "USA", 
    stadium: "SoFi Stadium", 
    capacity: "70,240",
    img: "https://images.unsplash.com/photo-1580655653885-65763b2597d0?auto=format&fit=crop&q=80&w=1200" 
  },
  { 
    name: "Vancouver", 
    country: "Canada", 
    stadium: "BC Place", 
    capacity: "54,500",
    img: "https://images.spaicelabs.com/images/flus6j8v/production/37d069f71f67b4591905dfab4aa98bb4c9703e07-2048x1360.jpg?rect=0,143,2048,1075&w=1200&h=630" 
  },
  { 
    name: "Miami", 
    country: "USA", 
    stadium: "Hard Rock Stadium", 
    capacity: "64,767",
    img: "https://images.unsplash.com/photo-1535498730771-e735b998cd64?auto=format&fit=crop&q=80&w=1200" 
  },
  { 
    name: "Dallas", 
    country: "USA", 
    stadium: "AT&T Stadium", 
    capacity: "80,000",
    img: "https://visit-dallas-proxy.imgix.net/https%3A%2F%2Fassets.simpleviewinc.com%2Fsimpleview%2Fimage%2Fupload%2Fc_fit%2Cw_800%2Ch_600%2Fcrm%2Fdallas%2FATTStadium-Dallas-MeetingPlannersImg0-9bff72b25056b3a_9bff73fb-5056-b3a8-491379cce29657b5.png?auto=compress%2Cformat&fit=max&h=1080&q=80&w=1920&s=effeee1d95ba1d98a7367f558b41285b" 
  },
  { 
    name: "Atlanta", 
    country: "USA", 
    stadium: "Mercedes-Benz Stadium", 
    capacity: "71,000",
    img: "https://www.burohappold.com/wp-content/uploads/2016/04/mercedes-benz-stadium_dusk2_AMB-sports-entertainment-1.jpg" 
  }
];

const SYSTEM_INSTRUCTION = `
You are the "ELITE 2026 VIP Concierge". 
You are assisting high-net-worth global citizens who want to attend the 2026 World Cup in North America.
Your tone is professional, exclusive, and slightly urgent.
Key Information:
- Total Slots: 250 (decreasing live).
- Phase 1: GHS 300 Application Fee (setup & slot reservation).
- Phase 2: USD 400 Medical Clearance (mandatory for entry protocols).
- Phase 3: USD 5,000 Visa Processing (Only payable on SUCCESSFUL approval).
- Our Sole Responsibility: SECURING THE VISA. We do not provide match tickets, flights, or hotels.
- Host Nations: USA, Canada, Mexico. 16 cities total.
- Official Support Contact: WhatsApp ${SUPPORT_NUMBER}.
Keep responses concise but premium.
`;

// --- UI Components ---

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = TOURNAMENT_START.getTime() - now;
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        mins: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        secs: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-4 md:gap-8 justify-center">
      {[
        { label: 'Days', val: timeLeft.days },
        { label: 'Hrs', val: timeLeft.hours },
        { label: 'Min', val: timeLeft.mins },
        { label: 'Sec', val: timeLeft.secs }
      ].map((item, i) => (
        <div key={i} className="text-center group">
          <div className="text-3xl md:text-5xl font-accent text-white group-hover:text-emerald-500 transition-colors">
            {String(item.val).padStart(2, '0')}
          </div>
          <div className="text-[10px] uppercase font-black tracking-widest text-zinc-500 mt-2">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
};

const VIPScoreboard = () => {
  const [slots, setSlots] = useState(192);
  useEffect(() => {
    const timer = setInterval(() => {
      if (Math.random() > 0.92) setSlots(s => Math.max(12, s - 1));
    }, 15000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative group">
      <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-[3rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
      <div className="relative bg-zinc-950/90 p-10 rounded-[3rem] border border-zinc-800 backdrop-blur-2xl">
        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-3">
            <div className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_15px_#10b981]"></div>
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500/80">Allocation Live</span>
          </div>
          <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest border border-zinc-800 px-3 py-1 rounded-full">
            VIP Pool
          </div>
        </div>
        <div className="text-center mb-10">
          <div className="relative inline-block">
             <span className="text-[10rem] font-accent text-white leading-none tracking-tighter drop-shadow-2xl">
              {slots}
            </span>
            <div className="absolute -top-4 -right-4 bg-emerald-500 text-black text-[10px] font-black px-3 py-1 rounded-md rotate-12">
              LIMITED
            </div>
          </div>
          <p className="text-[12px] font-black uppercase tracking-[0.6em] text-emerald-500 mt-6">Remaining Access Slots</p>
        </div>
        <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden mb-6">
          <div 
            className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 transition-all duration-1000 shadow-[0_0_20px_rgba(16,185,129,0.4)]"
            style={{ width: `${(slots / TOTAL_SLOTS) * 100}%` }}
          ></div>
        </div>
        <div className="flex justify-between items-center text-[10px] font-black uppercase text-zinc-600 tracking-widest">
           <span>Total Capacity: 250</span>
           <span>Global Inventory</span>
        </div>
      </div>
    </div>
  );
};

const CityExplorer = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="cities" className="py-24 md:py-40 px-6 md:px-12 bg-black relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-emerald-600/5 rounded-full blur-[100px] md:blur-[150px] -z-10"></div>
      <div className="max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-2 gap-12 md:gap-24 items-center">
        {/* Info Column */}
        <div className="w-full order-1 lg:order-none">
          <div className="h-1 w-20 bg-emerald-500 mb-8"></div>
          <h2 className="text-5xl md:text-8xl font-title font-black text-white uppercase mb-8 tracking-tighter leading-none">
            LEGENDARY <br/> <span className="text-emerald-500 italic">VENUES.</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-400 mb-10 md:mb-14 max-w-lg font-medium leading-relaxed">
            The tournament spans three nations. From the high altitude of Mexico City to the coastal breeze of Vancouver. We secure your entry to every arena.
          </p>
          
          {/* City Selector Buttons - Hidden on small mobile to favor the image, then revealed below it or kept for interactivity */}
          <div className="hidden lg:grid grid-cols-2 gap-3">
            {HOST_CITIES.map((city, idx) => (
              <button 
                key={idx}
                onClick={() => setActive(idx)}
                className={`p-5 rounded-3xl border-2 text-left transition-all duration-500 group relative overflow-hidden ${active === idx ? 'bg-emerald-600 border-emerald-500 text-white shadow-2xl scale-105' : 'bg-zinc-900/50 border-zinc-800 text-zinc-500 hover:border-emerald-500/50'}`}
              >
                <div className="relative z-10">
                  <p className="text-[10px] font-black uppercase tracking-widest mb-1 opacity-60">{city.country}</p>
                  <p className="font-bold text-lg leading-tight">{city.name}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Media Column - Promoted for Mobile "Wow" */}
        <div className="w-full order-2 lg:order-none relative group perspective">
          <div className="aspect-[4/5] rounded-[2.5rem] md:rounded-[4rem] overflow-hidden border-2 border-zinc-800 shadow-2xl transition-transform duration-700 hover:scale-[1.02] bg-zinc-900 relative">
            <img 
              src={HOST_CITIES[active].img} 
              alt={HOST_CITIES[active].stadium} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              key={HOST_CITIES[active].name} 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
            <div className="absolute bottom-10 md:bottom-16 left-8 md:left-12 right-8 md:right-12 animate-in slide-in-from-bottom-10 duration-500">
              <div className="flex items-center gap-3 mb-2 md:mb-4">
                <span className="h-px w-6 md:w-8 bg-emerald-500"></span>
                <p className="text-emerald-500 font-black uppercase tracking-[0.4em] text-[10px] md:text-xs">Official Arena</p>
              </div>
              <h3 className="text-4xl md:text-6xl font-title font-black text-white uppercase leading-none mb-4">{HOST_CITIES[active].stadium}</h3>
              <div className="flex justify-between items-end border-t border-zinc-800 pt-4 md:pt-6">
                <div>
                  <p className="text-zinc-500 text-[8px] md:text-[10px] font-black uppercase tracking-widest mb-1">Location</p>
                  <p className="text-white font-bold uppercase tracking-widest text-[10px] md:text-sm">{HOST_CITIES[active].name}, {HOST_CITIES[active].country}</p>
                </div>
                <div className="text-right">
                  <p className="text-zinc-500 text-[8px] md:text-[10px] font-black uppercase tracking-widest mb-1">Capacity</p>
                  <p className="text-emerald-500 font-black tracking-widest text-[10px] md:text-sm">{HOST_CITIES[active].capacity}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -top-6 md:-top-12 -right-6 md:-right-12 h-20 w-20 md:h-32 md:w-32 bg-emerald-600 rounded-full flex items-center justify-center animate-float shadow-[0_0_50px_rgba(16,185,129,0.3)] z-20">
            <i className="fas fa-soccer-ball text-2xl md:text-4xl text-white"></i>
          </div>
        </div>

        {/* Mobile Selector - Grid visible only on small screens */}
        <div className="w-full order-3 lg:hidden">
          <p className="text-emerald-500 font-black uppercase tracking-widest text-[10px] mb-6 text-center">Tap to explore destinations</p>
          <div className="grid grid-cols-2 gap-3">
            {HOST_CITIES.map((city, idx) => (
              <button 
                key={idx}
                onClick={() => setActive(idx)}
                className={`p-4 rounded-2xl border-2 text-left transition-all duration-300 group relative overflow-hidden ${active === idx ? 'bg-emerald-600 border-emerald-500 text-white shadow-xl' : 'bg-zinc-900/50 border-zinc-800 text-zinc-500'}`}
              >
                <div className="relative z-10">
                  <p className="text-[8px] font-black uppercase tracking-widest mb-1 opacity-60">{city.country}</p>
                  <p className="font-bold text-sm leading-tight">{city.name}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const FeeTicket = ({ title, amount, currency, desc, phase, success = false }: any) => (
  <div className={`relative ticket-cutout p-12 rounded-[3.5rem] transition-all duration-500 hover:-translate-y-3 group ${success ? 'border-emerald-500 shadow-[0_0_40px_rgba(16,185,129,0.1)] bg-zinc-950' : 'border-zinc-800 bg-zinc-900/30'}`}>
    {success && (
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-500 text-black text-[10px] font-black px-6 py-2 rounded-full uppercase tracking-widest shadow-xl whitespace-nowrap">
        Final Settlement
      </div>
    )}
    <div className="flex justify-between items-start mb-10">
      <p className="text-[11px] font-black uppercase tracking-[0.4em] text-zinc-500">{phase}</p>
      <i className={`fas ${success ? 'fa-shield-check text-emerald-500' : 'fa-circle-check text-zinc-700'} text-xl`}></i>
    </div>
    <h3 className="text-4xl font-title font-black text-white uppercase mb-8 leading-tight">{title}</h3>
    <div className="mb-10 flex items-baseline">
      <span className="text-xl font-black text-zinc-700 mr-3">{currency}</span>
      <span className="text-6xl md:text-8xl font-accent text-white group-hover:text-emerald-500 transition-colors">{amount}</span>
    </div>
    <p className="text-sm text-zinc-400 font-medium leading-relaxed mb-8">{desc}</p>
    <div className={`mt-auto pt-8 border-t ${success ? 'border-emerald-500/20' : 'border-zinc-800'}`}>
       <div className="flex items-center gap-3">
          <div className={`w-2 h-2 rounded-full ${success ? 'bg-emerald-500' : 'bg-zinc-700'}`}></div>
          <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{success ? 'Success-Linked Payment' : 'Immediate Processing'}</p>
       </div>
    </div>
  </div>
);

const ChatInterface = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: 'model', text: "Welcome to the Elite 2026 Portal. I'm your private concierge. How can I assist with your visa today?" }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  useEffect(scrollToBottom, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: { systemInstruction: SYSTEM_INSTRUCTION }
      });
      setMessages(prev => [...prev, { role: 'model', text: response.text || "Apologies, the connection is busy. Please try again." }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'model', text: "Error connecting to the concierge. Please check your network." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 md:bottom-12 right-6 md:right-12 z-[100] h-16 w-16 md:h-20 md:w-20 bg-emerald-600 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(16,185,129,0.4)] hover:scale-110 active:scale-95 transition-all group"
      >
        {isOpen ? <i className="fas fa-times text-xl md:text-2xl text-white"></i> : <i className="fas fa-comment-dots text-2xl md:text-3xl text-white"></i>}
      </button>

      {isOpen && (
        <div className="fixed bottom-24 md:bottom-36 right-6 md:right-12 z-[100] w-[calc(100vw-3rem)] md:w-[450px] h-[500px] md:h-[600px] bg-zinc-950 border-2 border-zinc-800 rounded-[2.5rem] md:rounded-[3rem] shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-10">
          <div className="p-6 md:p-8 bg-zinc-900 flex items-center gap-4 border-b border-zinc-800">
            <div className="h-10 w-10 md:h-12 md:w-12 bg-emerald-600 rounded-xl md:rounded-2xl flex items-center justify-center">
               <i className="fas fa-user-tie text-white text-lg md:text-xl"></i>
            </div>
            <div>
              <h3 className="font-title font-black text-white uppercase tracking-widest text-xs md:text-sm">Elite Concierge</h3>
              <p className="text-emerald-500 text-[8px] md:text-[9px] font-black uppercase tracking-widest flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                Direct Encrypted Line
              </p>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 scrollbar-hide">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 md:p-5 rounded-2xl md:rounded-3xl text-xs md:text-sm leading-relaxed ${m.role === 'user' ? 'bg-emerald-600 text-white rounded-tr-none' : 'bg-zinc-900 text-zinc-300 rounded-tl-none border border-zinc-800'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && <div className="text-[10px] text-zinc-600 font-black uppercase tracking-widest animate-pulse">Concierge is typing...</div>}
            <div ref={chatEndRef} />
          </div>
          <form onSubmit={handleSend} className="p-4 md:p-6 bg-zinc-900/50 border-t border-zinc-800 flex gap-3 md:gap-4">
            <input 
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Inquire status..."
              className="flex-1 bg-black border border-zinc-800 rounded-xl md:rounded-2xl px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm text-white focus:outline-none focus:border-emerald-500 transition-all"
            />
            <button className="h-12 w-12 md:h-14 md:w-14 bg-emerald-600 rounded-xl md:rounded-2xl flex items-center justify-center hover:bg-emerald-500 transition-all shadow-lg">
              <i className="fas fa-paper-plane text-white text-xs md:text-base"></i>
            </button>
          </form>
        </div>
      )}
    </>
  );
};

// --- Main Application ---

const App = () => {
  const [modal, setModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', passport: '', phone: '' });

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanNumber = SUPPORT_NUMBER.replace(/\+/g, '');
    const message = encodeURIComponent(`Hello Elite 2026 Concierge, I would like to activate my VIP slot.\n\nName: ${formData.name}\nPassport ID: ${formData.passport}\nWhatsApp: ${formData.phone}`);
    window.open(`https://wa.me/${cleanNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#020617]">
      {/* Dynamic Nav */}
      <nav className="fixed top-0 w-full z-50 px-6 md:px-12 py-4 md:py-8 flex justify-between items-center bg-gradient-to-b from-black/90 to-transparent backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-3 md:gap-5 group cursor-pointer">
          <div className="h-10 w-10 md:h-14 md:w-14 bg-white rounded-xl md:rounded-2xl flex items-center justify-center shadow-2xl transition-transform group-hover:rotate-12">
            <i className="fas fa-trophy text-black text-lg md:text-2xl"></i>
          </div>
          <span className="font-title text-xl md:text-4xl font-black uppercase tracking-tighter text-white">ELITE<span className="text-emerald-500 italic">2026</span></span>
        </div>
        <button 
          onClick={() => setModal(true)} 
          className="px-5 md:px-10 py-3 md:py-4 bg-emerald-600 text-white rounded-full font-black uppercase text-[10px] md:text-xs tracking-[0.1em] md:tracking-[0.2em] hover:bg-white hover:text-black hover:scale-105 transition-all shadow-[0_0_30px_rgba(16,185,129,0.2)] whitespace-nowrap"
        >
          Secure Portal
        </button>
      </nav>

      {/* Hero */}
      <header className="relative pt-40 md:pt-64 pb-20 md:pb-32 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 z-[-1]">
          <img 
            src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=2500" 
            alt="Stadium Hero" 
            className="w-full h-full object-cover opacity-10 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-[#020617]/50 to-[#020617]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 md:gap-32 items-center">
          <div className="relative z-10 text-center lg:text-left">
            <div className="inline-flex items-center gap-3 px-4 md:px-6 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full mb-8 md:mb-12">
              <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-emerald-500 rounded-full animate-ping"></span>
              <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.5em] text-emerald-400">Portal Open: June 2026 Ready</span>
            </div>
            <h1 className="text-5xl md:text-[10rem] font-title font-black text-white leading-[0.85] md:leading-[0.75] mb-10 md:mb-14 uppercase tracking-tighter animate-in slide-in-from-left-20 duration-1000">
              CLAIM <br className="hidden md:block" /> YOUR <span className="text-emerald-500 italic text-glow">ENTRY.</span>
            </h1>
            <p className="text-lg md:text-2xl text-zinc-400 leading-relaxed mb-10 md:mb-16 max-w-2xl font-medium border-l-4 border-emerald-500 pl-6 md:pl-8 mx-auto lg:mx-0">
              Securing travel access for 250 elite global citizens to witness the largest sporting event in history. We handle the complexity, you experience the glory.
            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 md:gap-8">
              <button 
                onClick={() => setModal(true)} 
                className="px-10 md:px-16 py-6 md:py-8 bg-white text-black rounded-3xl md:rounded-[2.5rem] font-black uppercase tracking-[0.2em] md:tracking-[0.4em] text-xs md:text-sm hover:bg-emerald-500 hover:text-white hover:scale-105 transition-all shadow-2xl"
              >
                Launch Application
              </button>
              <div className="flex items-center gap-4 px-6 md:px-10 py-4 bg-zinc-900/50 rounded-3xl md:rounded-[2.5rem] border border-zinc-800">
                <i className="fas fa-shield-halved text-emerald-500 text-2xl md:text-3xl"></i>
                <div className="text-left">
                   <p className="text-white text-[8px] md:text-[10px] font-black uppercase tracking-widest">Global Immunity</p>
                   <p className="text-zinc-500 text-[8px] md:text-[10px] uppercase font-bold">Visa Success Guarantee</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end animate-in fade-in zoom-in duration-1000">
            <VIPScoreboard />
          </div>
        </div>
      </header>

      {/* Ledger */}
      <section id="ledger" className="py-24 md:py-48 px-6 md:px-12 relative bg-zinc-950/40">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 md:mb-32 gap-8">
            <div>
              <p className="text-emerald-500 font-black uppercase tracking-[0.4em] text-xs mb-6">Financial Mandate</p>
              <h2 className="text-5xl md:text-7xl font-title font-black text-white uppercase tracking-tighter">THE <span className="text-zinc-600">LEDGER.</span></h2>
            </div>
            <p className="text-zinc-500 font-medium text-base md:text-lg max-w-md">Absolute transparency in our security operations. Predictable investments for a once-in-a-lifetime journey.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 md:gap-10">
            <FeeTicket phase="Initial Entry" title="Dossier Activation" amount="300" currency="GHS" desc="Required to initiate background verification and reserve one of the 250 global slots." />
            <FeeTicket phase="Health Phase" title="Medical Protocol" amount="400" currency="USD" desc="Official processing for host nation health certifications, required by North American border security." />
            <FeeTicket phase="Final Phase" title="Visa Clearance" amount="5,000" currency="USD" desc="Settlement for your travel visa. Only due AFTER your application is approved." success />
          </div>
        </div>
      </section>

      <CityExplorer />

      {/* Features Grid */}
      <section className="py-24 md:py-40 px-6 md:px-12 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-16 md:gap-20">
           {[
             { icon: 'fa-earth-americas', title: 'Tri-Nation Reach', desc: 'Seamless movement between USA, Canada, and Mexico under one concierge umbrella.' },
             { icon: 'fa-bolt', title: 'Priority Lane', desc: 'Direct document submission lines, bypassing standard wait times for elite citizens.' },
             { icon: 'fa-user-shield', title: '24/7 Security', desc: 'Personal concierge support from the moment of application until tournament kickoff.' }
           ].map((feat, i) => (
             <div key={i} className="group">
                <div className="h-16 w-16 md:h-20 md:w-20 bg-emerald-500/10 rounded-2xl md:rounded-3xl flex items-center justify-center mb-6 md:mb-8 border border-emerald-500/20 group-hover:bg-emerald-500 transition-all">
                  <i className={`fas ${feat.icon} text-2xl md:text-3xl text-emerald-500 group-hover:text-white`}></i>
                </div>
                <h3 className="text-xl md:text-2xl font-black text-white uppercase mb-4 tracking-tighter">{feat.title}</h3>
                <p className="text-zinc-500 text-sm md:text-base leading-relaxed font-medium">{feat.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 md:py-60 px-6 md:px-12 text-center relative overflow-hidden bg-black">
        <div className="absolute inset-0 opacity-10">
           <div className="pitch-lines"></div>
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="bg-white text-black inline-block px-8 py-2 md:px-10 md:py-3 rounded-xl md:rounded-2xl font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-[10px] mb-10 md:mb-14 shadow-2xl">Agency Mandate</div>
          <h2 className="text-4xl md:text-8xl font-title font-black text-white uppercase mb-12 md:mb-16 leading-tight tracking-tighter">"Your entry is our ONLY mission."</h2>
          <button 
            onClick={() => setModal(true)} 
            className="px-10 md:px-20 py-6 md:py-10 bg-emerald-600 rounded-[2rem] md:rounded-[3rem] font-black uppercase tracking-[0.2em] md:tracking-[0.4em] text-sm md:text-xl text-white hover:bg-white hover:text-black hover:scale-105 transition-all shadow-[0_0_100px_rgba(16,185,129,0.3)]"
          >
            Claim Your Slot
          </button>
        </div>
      </section>

      <footer className="py-24 md:py-40 px-6 md:px-12 border-t border-zinc-900 bg-black">
         <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-16 md:gap-12 text-center lg:text-left">
            <div>
               <span className="font-title text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">ELITE<span className="text-emerald-500">2026</span></span>
               <p className="mt-6 md:mt-8 text-zinc-500 font-medium max-w-sm mx-auto lg:mx-0">The world's premier visa security agency for the FIFA World Cup 2026. Private enterprise processing for 250 global slots only.</p>
            </div>
            <div className="flex flex-col md:flex-row gap-12 md:gap-16">
               <div className="space-y-4">
                  <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Operations</p>
                  <ul className="text-zinc-600 text-[10px] font-black uppercase tracking-widest space-y-3">
                    <li className="hover:text-white cursor-pointer transition-colors">Security Protocol</li>
                    <li className="hover:text-white cursor-pointer transition-colors">Privacy Charter</li>
                    <li className="hover:text-white cursor-pointer transition-colors">Terms of Mandate</li>
                  </ul>
               </div>
               <div className="space-y-4">
                  <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Socials</p>
                  <div className="flex justify-center lg:justify-start gap-6 text-zinc-600 text-xl md:text-2xl">
                    <a href={`https://wa.me/${SUPPORT_NUMBER.replace(/\+/g, '')}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors"><i className="fab fa-whatsapp"></i></a>
                    <a href="#" className="hover:text-white transition-colors"><i className="fab fa-instagram"></i></a>
                    <a href="#" className="hover:text-white transition-colors"><i className="fab fa-linkedin"></i></a>
                    <a href="#" className="hover:text-white transition-colors"><i className="fab fa-x-twitter"></i></a>
                  </div>
               </div>
            </div>
         </div>
         <div className="max-w-7xl mx-auto mt-20 md:mt-32 pt-10 md:pt-12 border-t border-zinc-900 text-[8px] md:text-[10px] text-zinc-700 uppercase font-black tracking-[0.3em] md:tracking-[0.5em] flex flex-col md:flex-row justify-between items-center gap-6">
            <span>© 2026 Elite Logistics International — Confidential Portal</span>
            <span>Secured with 256-bit encryption</span>
         </div>
      </footer>

      {/* Concierge Chat */}
      <ChatInterface />

      {/* Application Modal */}
      {modal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-black/98 backdrop-blur-3xl animate-in fade-in duration-300">
          <div className="bg-zinc-950 w-full max-w-4xl rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-20 border-2 border-zinc-900 relative shadow-[0_0_100px_rgba(0,0,0,0.5)] overflow-hidden max-h-[90vh] overflow-y-auto scrollbar-hide">
            <div className="absolute top-0 left-0 w-full h-1 md:h-2 bg-emerald-600"></div>
            <button onClick={() => setModal(false)} className="absolute top-6 md:top-12 right-6 md:right-12 text-zinc-500 hover:text-white transition-colors"><i className="fas fa-times text-2xl md:text-4xl"></i></button>
            <div className="mb-10 md:mb-16">
              <h2 className="text-4xl md:text-6xl font-title font-black text-white uppercase mb-4 md:mb-6 tracking-tighter">SECURE <span className="text-emerald-500">DOSSIER.</span></h2>
              <p className="text-zinc-500 font-black uppercase text-[10px] md:text-sm tracking-widest flex items-center gap-3">
                <i className="fas fa-lock text-emerald-500"></i>
                Phase 01 Activation: GHS 300
              </p>
            </div>
            <form className="space-y-6 md:space-y-10" onSubmit={handleApply}>
               <div className="grid md:grid-cols-2 gap-6 md:gap-10">
                 <div className="space-y-3 md:space-y-4">
                   <label className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Legal Name</label>
                   <input 
                    className="w-full bg-black border-2 border-zinc-900 rounded-2xl md:rounded-3xl p-5 md:p-7 font-bold text-white outline-none focus:border-emerald-500 transition-all placeholder:text-zinc-800 text-sm md:text-base" 
                    placeholder="FULL PASSPORT NAME" 
                    required 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                   />
                 </div>
                 <div className="space-y-3 md:space-y-4">
                   <label className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Passport ID</label>
                   <input 
                    className="w-full bg-black border-2 border-zinc-900 rounded-2xl md:rounded-3xl p-5 md:p-7 font-bold text-white outline-none focus:border-emerald-500 transition-all placeholder:text-zinc-800 text-sm md:text-base" 
                    placeholder="ALPHANUMERIC ID" 
                    required 
                    value={formData.passport}
                    onChange={e => setFormData({...formData, passport: e.target.value})}
                   />
                 </div>
               </div>
               <div className="space-y-3 md:space-y-4">
                   <label className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">WhatsApp Number</label>
                   <input 
                    className="w-full bg-black border-2 border-zinc-900 rounded-2xl md:rounded-3xl p-5 md:p-7 font-bold text-white outline-none focus:border-emerald-500 transition-all placeholder:text-zinc-800 text-sm md:text-base" 
                    placeholder="YOUR CONTACT NUMBER" 
                    required 
                    type="tel" 
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                   />
                   <div className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.2em] mt-2 flex flex-col md:flex-row md:items-center gap-2">
                     <div className="flex items-center gap-2">
                        <i className="fab fa-whatsapp text-emerald-500"></i>
                        Verified support line:
                     </div>
                     <a href={`https://wa.me/${SUPPORT_NUMBER.replace(/\+/g, '')}`} target="_blank" rel="noopener noreferrer" className="text-emerald-500 hover:underline">{SUPPORT_NUMBER}</a>
                   </div>
               </div>
               <div className="pt-6 md:pt-8">
                 <button type="submit" className="w-full py-6 md:py-8 bg-emerald-600 text-white rounded-2xl md:rounded-[3rem] font-black uppercase tracking-[0.2em] md:tracking-[0.4em] text-xs md:text-xl shadow-2xl hover:bg-emerald-500 hover:scale-[1.01] transition-all whitespace-normal">
                   Complete Registration on WhatsApp
                 </button>
                 <p className="text-center mt-6 md:mt-8 text-[9px] md:text-[10px] text-zinc-700 font-bold uppercase tracking-widest leading-relaxed">By activating, you agree to our 250-slot exclusivity terms.</p>
               </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
