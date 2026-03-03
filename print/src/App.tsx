/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Printer, 
  Box, 
  FileText, 
  Layers, 
  ChevronRight, 
  ArrowRight, 
  MapPin, 
  Activity,
  Upload,
  Settings as SettingsIcon,
  Truck,
  User
} from 'lucide-react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Production from './pages/Production';
import Inventory from './pages/Inventory';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import { motion } from 'motion/react';
import ProtectedRoute from './components/auth/ProtectedRoute';
import OrderTrackingButton from './components/OrderTrackingButton';
import OrderTable from './components/portal/OrderTable';
import PublicTrack from './pages/PublicTrack';

gsap.registerPlugin(ScrollTrigger);

// --- Components ---

const NoiseOverlay = () => (
  <div className="noise-overlay">
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <filter id="noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#noise)" />
    </svg>
  </div>
);

const MagneticButton = ({ children, className = "", variant = "primary" }: { children: React.ReactNode, className?: string, variant?: 'primary' | 'outline' | 'ghost' }) => {
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { left, top, width, height } = btn.getBoundingClientRect();
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);
      
      gsap.to(btn, {
        x: x * 0.2,
        y: y * 0.2,
        duration: 0.3,
        ease: "power2.out"
      });
    };

    const handleMouseLeave = () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)"
      });
    };

    btn.addEventListener('mousemove', handleMouseMove);
    btn.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      btn.removeEventListener('mousemove', handleMouseMove);
      btn.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const baseStyles = "relative px-8 py-4 rounded-full font-sans font-bold uppercase tracking-wider transition-all duration-300 overflow-hidden group";
  const variants = {
    primary: "bg-signal-red text-white",
    outline: "border-2 border-ink text-ink hover:text-white",
    ghost: "text-ink hover:bg-ink/5"
  };

  return (
    <button ref={btnRef} className={`${baseStyles} ${variants[variant]} ${className}`}>
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
      {variant !== 'ghost' && (
        <span className="absolute inset-0 bg-ink translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]" />
      )}
    </button>
  );
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-8 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 w-[90%] max-w-6xl rounded-full border border-ink/10 px-6 py-3 flex items-center justify-between ${scrolled ? 'bg-off-white/60 backdrop-blur-xl shadow-lg' : 'bg-transparent'}`}>
      <Link to="/" className="flex items-center gap-2">
        <div className="w-8 h-8 bg-signal-red rounded-full flex items-center justify-center">
          <Printer className="text-white w-5 h-5" />
        </div>
        <span className="font-mono font-bold text-lg tracking-tighter">PRINTVERSE ZW</span>
      </Link>
      
      <div className="hidden md:flex items-center gap-8 font-sans font-medium text-sm uppercase tracking-widest">
        {['Services', 'Portfolio', 'Portal', 'Contact'].map((item) => (
          <a key={item} href={`/#${item.toLowerCase()}`} className="hover:text-signal-red transition-colors duration-300">
            {item}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          <Link to="/dashboard">
            <MagneticButton className="!py-2 !px-6 !text-xs">
              Dashboard <ArrowRight className="w-3 h-3" />
            </MagneticButton>
          </Link>
        ) : (
          <Link to="/login">
            <MagneticButton variant="ghost" className="!py-2 !px-6 !text-xs">
              Login
            </MagneticButton>
          </Link>
        )}
      </div>
    </nav>
  );
};

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from(".hero-line-1", { y: 60, opacity: 0, duration: 1, ease: "power3.out" })
        .from(".hero-line-2", { y: 100, opacity: 0, duration: 1.2, ease: "power4.out" }, "-=0.8")
        .from(".hero-sub", { y: 20, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.6")
        .from(".hero-cta", { scale: 0.8, opacity: 0, duration: 0.6, ease: "back.out(1.7)" }, "-=0.4");
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-ink">
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" 
          alt="Industrial Fabrication" 
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
      </div>

      <div className="relative h-full flex flex-col justify-end pb-24 px-8 md:px-24 max-w-7xl mx-auto w-full">
        <div className="max-w-4xl">
          <h1 className="flex flex-col gap-0">
            <span className="hero-line-1 font-sans font-bold text-4xl md:text-6xl text-paper uppercase tracking-tighter">
              Print the
            </span>
            <span className="hero-line-2 font-serif italic text-7xl md:text-[12vw] text-signal-red leading-[0.85] -ml-2">
              Impossible.
            </span>
          </h1>
          
          <p className="hero-sub mt-8 font-mono text-paper/60 text-sm md:text-base uppercase tracking-[0.2em]">
            3D Printing · Documents · Posters · Banners · Plots · Gift Cards
          </p>

          <div className="hero-cta mt-12 flex flex-wrap gap-6">
            <MagneticButton className="!px-12 !py-6 !text-lg">
              Request a Quote <ArrowRight className="w-5 h-5" />
            </MagneticButton>
            <OrderTrackingButton className="!px-12 !py-6 !text-lg" />
          </div>
        </div>
      </div>
    </section>
  );
};

const FeatureCards = () => {
  const [active3D, setActive3D] = useState(0);
  const [docText, setDocText] = useState("");
  const [activeDay, setActiveDay] = useState(0);

  const jobs3D = [
    { label: "PLA Filament · 0.2mm Layer", title: "3D Fabrication" },
    { label: "Resin Detail Print · 0.05mm", title: "Precision Resin" },
    { label: "Large Format FDM Build", title: "Industrial Scale" }
  ];

  const days = ["MON", "TUE", "WED", "THU", "FRI"];

  useEffect(() => {
    // 3D Card Animation
    const interval3D = setInterval(() => {
      setActive3D((prev) => (prev + 1) % jobs3D.length);
    }, 3000);

    // Document Card Typewriter
    const fullText = "Processing A4 document... 120gsm gloss... binding ready... print queued.";
    let i = 0;
    const intervalDoc = setInterval(() => {
      setDocText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) i = 0;
    }, 100);

    // Scheduler Card
    const intervalDay = setInterval(() => {
      setActiveDay((prev) => (prev + 1) % days.length);
    }, 2000);

    return () => {
      clearInterval(interval3D);
      clearInterval(intervalDoc);
      clearInterval(intervalDay);
    };
  }, []);

  return (
    <section id="services" className="py-32 px-8 md:px-24 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Card 1: 3D Printing */}
      <div className="bg-off-white border border-ink/10 rounded-[2.5rem] p-10 flex flex-col h-[500px] shadow-sm hover:shadow-xl transition-shadow duration-500 overflow-hidden group">
        <div className="flex-1 relative">
          <div className="absolute inset-0 flex flex-col justify-center">
            {jobs3D.map((job, idx) => (
              <div 
                key={idx}
                className={`absolute w-full transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                  idx === active3D ? 'opacity-100 translate-y-0 scale-100' : 
                  idx === (active3D + 1) % jobs3D.length ? 'opacity-0 translate-y-12 scale-90' : 
                  'opacity-0 -translate-y-12 scale-90'
                }`}
              >
                <div className="bg-ink text-paper p-4 rounded-2xl font-mono text-xs mb-4">
                  {job.label}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-auto">
          <span className="font-mono text-xs text-ink/40 uppercase tracking-widest mb-2 block">Diagnostic Shuffler</span>
          <h3 className="font-sans font-bold text-3xl uppercase tracking-tighter mb-4">3D Fabrication</h3>
          <p className="text-ink/60 text-sm leading-relaxed">Layer-perfect builds from your model file. Precision output for prototyping and production.</p>
        </div>
      </div>

      {/* Card 2: Document Printing */}
      <div className="bg-off-white border border-ink/10 rounded-[2.5rem] p-10 flex flex-col h-[500px] shadow-sm hover:shadow-xl transition-shadow duration-500 overflow-hidden">
        <div className="flex-1 flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 bg-signal-red rounded-full animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-widest">Live Queue</span>
          </div>
          <div className="bg-ink/5 rounded-2xl p-6 flex-1 font-mono text-sm text-ink/80 relative">
            {docText}
            <span className="inline-block w-2 h-4 bg-signal-red ml-1 animate-bounce" />
          </div>
        </div>
        <div className="mt-8">
          <span className="font-mono text-xs text-ink/40 uppercase tracking-widest mb-2 block">Telemetry Typewriter</span>
          <h3 className="font-sans font-bold text-3xl uppercase tracking-tighter mb-4">Document Printing</h3>
          <p className="text-ink/60 text-sm leading-relaxed">From single pages to bulk business runs. High-speed, high-fidelity document production.</p>
        </div>
      </div>

      {/* Card 3: Posters & Banners */}
      <div className="bg-off-white border border-ink/10 rounded-[2.5rem] p-10 flex flex-col h-[500px] shadow-sm hover:shadow-xl transition-shadow duration-500 overflow-hidden">
        <div className="flex-1 grid grid-cols-5 gap-2 items-center">
          {days.map((day, idx) => (
            <div 
              key={day} 
              className={`h-24 rounded-xl border flex flex-col items-center justify-center transition-all duration-500 ${
                idx === activeDay ? 'bg-signal-red border-signal-red text-white scale-110 z-10' : 'bg-transparent border-ink/10 text-ink/40'
              }`}
            >
              <span className="font-mono text-[10px] font-bold">{day}</span>
              {idx === activeDay && <div className="w-1 h-1 bg-white rounded-full mt-2" />}
            </div>
          ))}
        </div>
        <div className="mt-8">
          <span className="font-mono text-xs text-ink/40 uppercase tracking-widest mb-2 block">Cursor Protocol Scheduler</span>
          <h3 className="font-sans font-bold text-3xl uppercase tracking-tighter mb-4">Posters & Banners</h3>
          <p className="text-ink/60 text-sm leading-relaxed">Large-format colour output, print-ready precision. Built for impact and durability.</p>
        </div>
      </div>
    </section>
  );
};

const FabricationPortal = () => {
  const [activeTab, setActiveTab] = useState<'quote' | 'tracking'>('quote');
  const [service, setService] = useState<'3d' | 'doc' | 'poster'>('3d');
  const [material, setMaterial] = useState('pla');
  const [quantity, setQuantity] = useState(1);
  const [dimensions, setDimensions] = useState({ x: 10, y: 10, z: 10 });
  
  const materials = {
    '3d': [
      { id: 'pla', name: 'PLA Pro (Black)', price: 0.15, setup: 5 },
      { id: 'resin', name: 'High-Detail Resin', price: 0.45, setup: 15 },
      { id: 'abs', name: 'Industrial ABS', price: 0.25, setup: 10 }
    ],
    'doc': [
      { id: '80gsm', name: '80gsm Standard', price: 0.05, setup: 2 },
      { id: '120gsm', name: '120gsm Gloss', price: 0.12, setup: 5 },
      { id: '250gsm', name: '250gsm Card', price: 0.35, setup: 10 }
    ],
    'poster': [
      { id: 'vinyl', name: 'Outdoor Vinyl', price: 25.00, setup: 20 },
      { id: 'satin', name: 'Satin Photo', price: 18.00, setup: 15 },
      { id: 'canvas', name: 'Premium Canvas', price: 45.00, setup: 30 }
    ]
  };

  const calculateTotal = () => {
    const selected = materials[service].find(m => m.id === material);
    if (!selected) return 0;
    
    let base = selected.setup;
    if (service === '3d') {
      const volume = (dimensions.x * dimensions.y * dimensions.z) / 1000; // simplified volume
      base += volume * selected.price * quantity;
    } else if (service === 'doc') {
      base += selected.price * quantity;
    } else {
      base += selected.price * quantity; // per sqm simplified
    }
    return base.toFixed(2);
  };

  return (
    <section id="portal" className="bg-off-white py-32 px-8 md:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div>
            <span className="font-mono text-xs text-signal-red uppercase tracking-[0.3em] mb-4 block">Fabrication Portal</span>
            <h2 className="font-sans font-bold text-5xl md:text-7xl uppercase tracking-tighter">Command Center.</h2>
          </div>
          
          <div className="flex bg-ink/5 p-1 rounded-full brutalist-border">
            <button 
              onClick={() => setActiveTab('quote')}
              className={`px-8 py-3 rounded-full font-mono text-xs uppercase tracking-widest transition-all ${activeTab === 'quote' ? 'bg-ink text-paper' : 'text-ink/40 hover:text-ink'}`}
            >
              Instant Quote
            </button>
            <button 
              onClick={() => setActiveTab('tracking')}
              className={`px-8 py-3 rounded-full font-mono text-xs uppercase tracking-widest transition-all ${activeTab === 'tracking' ? 'bg-ink text-paper' : 'text-ink/40 hover:text-ink'}`}
            >
              Order Tracking
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {activeTab === 'quote' ? (
            <>
              {/* Quote Calculator */}
              <div className="lg:col-span-7 bg-white brutalist-border rounded-[3rem] p-12 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
                  {(['3d', 'doc', 'poster'] as const).map((s) => (
                    <button 
                      key={s}
                      onClick={() => { setService(s); setMaterial(materials[s][0].id); }}
                      className={`p-6 rounded-2xl border-2 transition-all text-left ${service === s ? 'border-signal-red bg-signal-red/5' : 'border-ink/5 hover:border-ink/20'}`}
                    >
                      <span className="font-mono text-[10px] uppercase tracking-widest block mb-2 opacity-40">{s === '3d' ? 'Additive' : s === 'doc' ? 'Digital' : 'Large Format'}</span>
                      <span className="font-sans font-bold uppercase tracking-tight">{s === '3d' ? '3D Printing' : s === 'doc' ? 'Documents' : 'Posters'}</span>
                    </button>
                  ))}
                </div>

                <div className="space-y-8">
                  <div>
                    <label className="font-mono text-[10px] uppercase tracking-widest mb-4 block opacity-40">Select Material</label>
                    <select 
                      value={material}
                      onChange={(e) => setMaterial(e.target.value)}
                      className="w-full bg-ink/5 brutalist-border rounded-xl px-6 py-4 font-sans font-bold outline-none focus:border-signal-red transition-colors"
                    >
                      {materials[service].map(m => (
                        <option key={m.id} value={m.id}>{m.name}</option>
                      ))}
                    </select>
                  </div>

                  {service === '3d' && (
                    <div className="grid grid-cols-3 gap-4">
                      {(['x', 'y', 'z'] as const).map((axis) => (
                        <div key={axis}>
                          <label className="font-mono text-[10px] uppercase tracking-widest mb-2 block opacity-40">{axis} (mm)</label>
                          <input 
                            type="number" 
                            value={dimensions[axis]}
                            onChange={(e) => setDimensions({...dimensions, [axis]: Number(e.target.value)})}
                            className="w-full bg-ink/5 brutalist-border rounded-xl px-6 py-4 font-sans font-bold outline-none focus:border-signal-red transition-colors"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  <div>
                    <label className="font-mono text-[10px] uppercase tracking-widest mb-2 block opacity-40">Quantity</label>
                    <input 
                      type="number" 
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      className="w-full bg-ink/5 brutalist-border rounded-xl px-6 py-4 font-sans font-bold outline-none focus:border-signal-red transition-colors"
                    />
                  </div>

                  <div className="pt-8 border-t border-ink/5">
                    <div className="bg-ink text-paper rounded-[2rem] p-10 flex flex-col md:flex-row items-center justify-between gap-8">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-widest opacity-40 block mb-2">Estimated Total</span>
                        <span className="font-sans font-bold text-5xl tracking-tighter text-signal-red">${calculateTotal()}</span>
                      </div>
                      <MagneticButton className="!px-12 !py-6">
                        Start Production <ChevronRight className="w-5 h-5" />
                      </MagneticButton>
                    </div>
                  </div>
                </div>
              </div>

              {/* File Upload Zone */}
              <div className="lg:col-span-5 flex flex-col gap-8">
                <div className="bg-ink text-paper rounded-[3rem] p-12 flex-1 flex flex-col items-center justify-center text-center border-2 border-dashed border-paper/20 hover:border-signal-red transition-colors cursor-pointer group">
                  <div className="w-20 h-20 bg-paper/5 rounded-full flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                    <Upload className="w-8 h-8 text-signal-red" />
                  </div>
                  <h3 className="font-sans font-bold text-2xl uppercase tracking-tight mb-4">Protocol: Upload</h3>
                  <p className="text-paper/40 text-sm font-mono leading-relaxed">Drag & Drop Production Files<br/>STL · PDF · AI · DXF · PNG</p>
                </div>
                
                <div className="bg-white brutalist-border rounded-[3rem] p-12">
                  <h4 className="font-mono text-[10px] uppercase tracking-widest mb-6 opacity-40">Security Protocol</h4>
                  <ul className="space-y-4 font-mono text-[10px] text-ink/60 uppercase tracking-wider">
                    <li className="flex items-center gap-3"><Activity className="w-3 h-3 text-signal-red" /> End-to-end encrypted transfer</li>
                    <li className="flex items-center gap-3"><Activity className="w-3 h-3 text-signal-red" /> Automated pre-flight check</li>
                    <li className="flex items-center gap-3"><Activity className="w-3 h-3 text-signal-red" /> Immediate operator review</li>
                  </ul>
                </div>
              </div>
            </>
          ) : (
            /* Order Dashboard */
            <div className="lg:col-span-12 bg-white brutalist-border rounded-[3rem] p-12 shadow-sm">
              <OrderTable />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};


const Philosophy = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".philosophy-text span", {
        scrollTrigger: {
          trigger: ".philosophy-text",
          start: "top 80%",
          end: "bottom 20%",
          scrub: 1,
        },
        opacity: 0.1,
        stagger: 0.1,
        y: 20,
        ease: "power2.out"
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-ink py-48 px-8 md:px-24 overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2069&auto=format&fit=crop" 
          alt="Concrete Texture" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative max-w-5xl mx-auto text-center">
        <p className="font-mono text-paper/40 text-xs uppercase tracking-[0.3em] mb-12">The Manifesto</p>
        <h2 className="philosophy-text font-sans text-2xl md:text-4xl text-paper leading-tight text-balance">
          {`Most print shops focus on: fast turnaround, cheap volume, good-enough results.`.split(" ").map((word, i) => (
            <span key={i} className="inline-block mr-2">{word}</span>
          ))}
          <div className="mt-12">
            <span className="text-paper/40 block mb-4">We focus on:</span>
            <span className="font-serif italic text-7xl md:text-9xl text-signal-red block">precision.</span>
          </div>
        </h2>
      </div>
    </section>
  );
};

const Protocol = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.protocol-card');
      
      cards.forEach((card, i) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top top",
          pin: true,
          pinSpacing: false,
          scrub: true,
        });

        if (i < cards.length - 1) {
          gsap.to(card, {
            scrollTrigger: {
              trigger: cards[i + 1],
              start: "top bottom",
              end: "top top",
              scrub: true,
            },
            scale: 0.9,
            filter: "blur(20px)",
            opacity: 0.5,
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const steps = [
    {
      id: "01",
      title: "Upload Your File",
      body: "Send us your design — PDF, STL, AI, DXF or image. We handle the rest with automated pre-flight checks.",
      icon: <Upload className="w-12 h-12 text-signal-red" />,
      bg: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: "02",
      title: "We Spec Your Job",
      body: "Material, resolution, finish, and quantity — confirmed with you before production starts. No guesswork.",
      icon: <Settings className="w-12 h-12 text-signal-red" />,
      bg: "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: "03",
      title: "Collect or Deliver",
      body: "Pick up in-store or get your order delivered across Zimbabwe. Fast, secure, and tracked.",
      icon: <Truck className="w-12 h-12 text-signal-red" />,
      bg: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <section ref={containerRef} className="bg-ink">
      {steps.map((step, i) => (
        <div key={i} className="protocol-card h-screen w-full flex items-center justify-center px-8 md:px-24">
          <div className="relative w-full max-w-7xl h-[80vh] bg-off-white rounded-[3rem] overflow-hidden flex flex-col md:flex-row shadow-2xl">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <img src={step.bg} alt="Background" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            
            <div className="relative flex-1 p-12 md:p-24 flex flex-col justify-center">
              <span className="font-mono text-signal-red text-2xl mb-8 block">{step.id}</span>
              <h3 className="font-sans font-bold text-5xl md:text-7xl uppercase tracking-tighter mb-8">{step.title}</h3>
              <p className="text-ink/60 text-xl max-w-xl leading-relaxed">{step.body}</p>
            </div>

            <div className="relative w-full md:w-1/3 bg-ink/5 flex items-center justify-center border-l border-ink/10">
              <div className="relative">
                <div className="absolute inset-0 bg-signal-red/20 blur-3xl rounded-full" />
                {step.icon}
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

const ServicesCTA = () => (
  <section className="bg-paper py-32 px-8 md:px-24 text-center">
    <div className="max-w-4xl mx-auto">
      <h2 className="font-sans font-bold text-5xl md:text-7xl uppercase tracking-tighter mb-12">
        Every Format. Every Scale. One Studio.
      </h2>
      
      <div className="flex flex-wrap justify-center gap-4 mb-16">
        {['3D Printing', 'Documents', 'Posters', 'Banners', 'Plots', 'Gift Cards'].map((service) => (
          <span key={service} className="px-6 py-3 border border-ink/20 rounded-full font-mono text-sm uppercase tracking-widest text-ink/60">
            {service}
          </span>
        ))}
      </div>

      <MagneticButton className="!px-16 !py-8 !text-2xl">
        Request a Quote
      </MagneticButton>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-ink text-paper pt-32 pb-12 px-8 md:px-24 rounded-t-[4rem]">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
      <div className="col-span-1 md:col-span-2">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-signal-red rounded-full flex items-center justify-center">
            <Printer className="text-white w-5 h-5" />
          </div>
          <span className="font-mono font-bold text-2xl tracking-tighter">PRINTVERSE ZW</span>
        </div>
        <p className="text-paper/40 text-lg max-w-md">
          Zimbabwe's precision print studio. Built for designers, engineers, and creators who demand the impossible.
        </p>
      </div>

      <div>
        <h4 className="font-sans font-bold uppercase tracking-widest text-xs mb-8 text-paper/40">Navigation</h4>
        <ul className="flex flex-col gap-4 font-mono text-sm">
          {['Services', 'Portfolio', 'About', 'Contact'].map((item) => (
            <li key={item}><a href="#" className="hover:text-signal-red transition-colors">{item}</a></li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="font-sans font-bold uppercase tracking-widest text-xs mb-8 text-paper/40">Connect</h4>
        <ul className="flex flex-col gap-4 font-mono text-sm">
          <li><a href="#" className="hover:text-signal-red transition-colors">Instagram</a></li>
          <li><a href="#" className="hover:text-signal-red transition-colors">LinkedIn</a></li>
          <li><a href="#" className="hover:text-signal-red transition-colors">Twitter</a></li>
        </ul>
      </div>
    </div>

    <div className="max-w-7xl mx-auto pt-12 border-t border-paper/10 flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/40">Systems Operational</span>
      </div>

      <div className="flex items-center gap-2 text-paper/40 font-mono text-xs">
        <MapPin className="w-3 h-3" />
        <span>Harare, Zimbabwe</span>
      </div>

      <p className="font-mono text-[10px] text-paper/20 uppercase tracking-widest">
        © 2026 PrintVerse ZW. Precision Built.
      </p>
    </div>
  </footer>
);

const Portfolio = () => {
  const projects = [
    { title: "Precision Gear Set", category: "3D PRINTING", img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop" },
    { title: "Architectural Model", category: "RESIN PRINT", img: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=2070&auto=format&fit=crop" },
    { title: "Corporate Identity", category: "DOCUMENTS", img: "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?q=80&w=2070&auto=format&fit=crop" },
    { title: "Event Banner", category: "LARGE FORMAT", img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop" },
    { title: "Custom Gift Cards", category: "SPECIALTY", img: "https://images.unsplash.com/photo-1556740734-7f96267b118a?q=80&w=2070&auto=format&fit=crop" },
    { title: "Industrial Prototype", category: "FDM BUILD", img: "https://images.unsplash.com/photo-1581092335397-9583ee92d0bb?q=80&w=2070&auto=format&fit=crop" }
  ];

  return (
    <section id="portfolio" className="py-32 px-8 md:px-24 bg-ink">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="font-mono text-xs text-signal-red uppercase tracking-[0.3em] mb-4 block">Portfolio</span>
          <h2 className="font-sans font-bold text-5xl md:text-7xl uppercase tracking-tighter text-paper">Selected Works.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative aspect-square overflow-hidden rounded-[2.5rem] bg-paper/5"
            >
              <img 
                src={project.img} 
                alt={project.title}
                className="w-full h-full object-cover opacity-60 group-hover:scale-110 group-hover:opacity-100 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-8 left-8">
                <span className="font-mono text-[10px] text-signal-red uppercase tracking-widest block mb-2">{project.category}</span>
                <h3 className="font-sans font-bold text-xl text-paper uppercase tracking-tight">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Home = () => (
  <>
    <Navbar />
    <Hero />
    <FeatureCards />
    <Portfolio />
    <FabricationPortal />
    <Philosophy />
    <Protocol />
    <ServicesCTA />
    <Footer />
  </>
);

export default function App() {
  return (
    <main className="relative min-h-screen selection:bg-signal-red selection:text-white">
      <NoiseOverlay />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/track/:orderId" element={<PublicTrack />} />
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/production" 
          element={
            <ProtectedRoute>
              <Production />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/inventory" 
          element={
            <ProtectedRoute>
              <Inventory />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/analytics" 
          element={
            <ProtectedRoute>
              <Analytics />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/settings" 
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </main>
  );
}
