/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MessageSquare, 
  Star, 
  CheckCircle2, 
  ArrowRight, 
  MapPin, 
  Mail, 
  Clock, 
  Facebook, 
  Linkedin, 
  Instagram,
  ChevronDown,
  Menu,
  X,
  Quote,
  ShieldCheck,
  Zap,
  Ban,
  FileText,
  PoundSterling,
  Hammer,
  Home,
  Droplets,
  Construction,
  Search,
  Award,
  Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}: { 
  children: React.ReactNode; 
  variant?: 'primary' | 'secondary' | 'outline' | 'black'; 
  className?: string;
  [key: string]: any;
}) => {
  const baseStyles = "px-8 py-4 font-black uppercase text-[0.7rem] tracking-[0.2em] transition-all duration-500 flex items-center justify-center gap-3 relative overflow-hidden group";
  const variants = {
    primary: "bg-brand-yellow text-brand-black hover:bg-brand-yellow-bright shadow-[0_0_0_0_rgba(255,215,0,0.4)] hover:shadow-[0_0_20px_5px_rgba(255,215,0,0.3)]",
    secondary: "bg-brand-white text-brand-black hover:bg-brand-off-white shadow-xl hover:shadow-2xl",
    outline: "border-2 border-brand-yellow text-brand-yellow hover:bg-brand-yellow hover:text-brand-black shadow-[inset_0_0_0_0_rgba(255,215,0,1)] hover:shadow-[inset_0_0_0_30px_rgba(255,215,0,1)]",
    black: "bg-brand-black text-brand-white hover:bg-brand-black-light border border-brand-white/10 hover:border-brand-yellow/50"
  };

  return (
    <motion.button 
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${className}`} 
      {...props}
    >
      <span className="relative z-10 flex items-center gap-3">{children}</span>
      {variant === 'primary' && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
      )}
    </motion.button>
  );
};

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <span className="text-brand-yellow uppercase text-[0.7rem] font-bold tracking-[0.2em] mb-4 block">
    {children}
  </span>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Roofing', href: '#services' },
    { name: 'Guttering', href: '#services' },
    { name: 'Local', href: '#about' },
    { name: 'About', href: '#about' },
    { name: 'Blog', href: '#' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full h-[70px] z-50 transition-all duration-300 border-b-2 border-brand-yellow ${isScrolled ? 'bg-brand-black/90 backdrop-blur-md' : 'bg-brand-black'}`}>
      <div className="max-w-7xl mx-auto h-full px-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-yellow clip-house flex items-center justify-center">
            <Home className="text-brand-black w-5 h-5" />
          </div>
          <div>
            <div className="text-brand-white font-extrabold text-lg leading-tight">
              Oxford <span className="text-brand-yellow">Roofing</span>
            </div>
            <div className="text-[0.6rem] text-brand-yellow font-black tracking-[0.3em] uppercase leading-none">
              Experts
            </div>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-brand-white uppercase text-[0.78rem] font-semibold tracking-wider hover:text-brand-yellow transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <a href="tel:01865000000" className="hidden lg:flex items-center gap-2 text-brand-yellow border border-brand-yellow px-4 py-2 text-[0.78rem] font-bold uppercase tracking-wider hover:bg-brand-yellow hover:text-brand-black transition-all">
            <Phone size={14} />
            01865 000 000
          </a>
          <Button className="hidden sm:flex px-4 py-2 text-[0.78rem]">
            Free Quote
          </Button>
          <button 
            className="md:hidden text-brand-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-[70px] left-0 w-full bg-brand-black border-b border-brand-yellow md:hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-brand-white uppercase text-sm font-semibold tracking-wider"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a href="tel:01865000000" className="flex items-center gap-2 text-brand-yellow font-bold uppercase text-sm">
                <Phone size={16} />
                01865 000 000
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-[70px] bg-brand-black overflow-hidden flex items-center">
      {/* Background Image with Blur and Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://res.cloudinary.com/dddvmez6s/image/upload/v1773596113/raze-solar-Scaj0T40nFI-unsplash_kdd58v.jpg" 
          alt="Roofing Background" 
          className="w-full h-full object-cover opacity-40 blur-[2px]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-brand-black/70" />
        <div className="absolute inset-0 diagonal-stripes opacity-30" />
      </div>

      {/* Radial Glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] yellow-glow opacity-40 -translate-y-1/2 translate-x-1/4 pointer-events-none z-0" />
      
      <div className="max-w-7xl mx-auto px-4 py-32 grid lg:grid-cols-2 gap-20 items-center relative z-10">
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-brand-black-light border border-brand-yellow/30 px-4 py-2 rounded-full mb-10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-yellow opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-yellow"></span>
            </span>
            <span className="text-[0.65rem] font-bold uppercase tracking-widest text-brand-white">
              Oxford's Most Trusted Roofers
            </span>
          </div>

          <h1 className="text-brand-white font-black text-3xl md:text-5xl lg:text-6xl leading-[1.1] mb-8">
            Oxford's #1 <br />
            <span className="text-brand-yellow">Roofing Experts</span> <br />
            You Can Trust
          </h1>

          <p className="text-brand-white/65 text-base md:text-lg font-normal max-w-xl mb-12 leading-relaxed">
            From <span className="text-brand-white font-bold">emergency repairs</span> to <span className="text-brand-white font-bold">full roof replacements</span>, Oxford Roofing Experts deliver fast, reliable, and affordable roofing solutions across Oxford and Oxfordshire. <span className="text-brand-white font-bold">No hidden fees. No call-out charges.</span> Just outstanding results.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 mb-20">
            <Button className="text-sm px-10 py-5">
              <Home size={18} />
              Get a Free Quote
            </Button>
            <Button variant="outline" className="text-sm px-10 py-5 border-brand-white text-brand-white hover:bg-brand-white hover:text-brand-black">
              <Phone size={18} />
              Call Now
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 mb-16">
            {[
              { num: '500+', label: 'Roofs Completed' },
              { num: '15+', label: 'Years Experience' },
              { num: '4.9★', label: 'Google Rating' },
              { num: '24/7', label: 'Emergency Cover' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-brand-yellow text-2xl md:text-3xl font-black mb-1">{stat.num}</div>
                <div className="text-brand-white/40 text-[0.6rem] font-bold uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Verified Icons */}
          <div className="flex flex-wrap items-center gap-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-brand-white rounded-full flex items-center justify-center text-brand-black">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.92 3.36-2.08 4.52-1.24 1.24-3.12 2.24-5.76 2.24-4.64 0-8.44-3.76-8.44-8.4s3.8-8.4 8.44-8.4c2.48 0 4.28.96 5.64 2.28l2.32-2.32C18.52 2.16 15.88 1 12.48 1 5.84 1 .44 6.4.44 13s5.4 12 12.04 12c3.56 0 6.24-1.16 8.44-3.44 2.24-2.24 2.96-5.4 2.96-7.92 0-.76-.08-1.48-.2-2.16h-11.24z"/></svg>
              </div>
              <span className="text-[0.6rem] font-black uppercase tracking-widest text-brand-white">Google Verified</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-[#FF1A1A] rounded-full flex items-center justify-center text-white">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M12 12l-1.5 1.5L9 12l1.5-1.5L12 12zm0-12L0 12l12 12 12-12L12 0zm0 18.5c-3.59 0-6.5-2.91-6.5-6.5s2.91-6.5 6.5-6.5 6.5 2.91 6.5 6.5-2.91 6.5-6.5 6.5z"/></svg>
              </div>
              <span className="text-[0.6rem] font-black uppercase tracking-widest text-brand-white">Yelp Top Rated</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-[#00B67A] flex items-center justify-center text-white">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M24 9.3l-9.1-.8L12 0 9.1 8.5 0 9.3l6.9 6-2.1 8.7 7.2-4.5 7.2 4.5-2.1-8.7L24 9.3z"/></svg>
              </div>
              <span className="text-[0.6rem] font-black uppercase tracking-widest text-brand-white">Trustpilot</span>
            </div>
          </div>
        </motion.div>

        {/* Right Form Card */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-brand-black-soft border border-brand-white/5 p-8 relative"
        >
          {/* Top Gradient Bar */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-yellow to-brand-yellow-bright" />
          <div className="absolute inset-0 border border-brand-yellow/10 pointer-events-none shadow-[0_0_30px_rgba(245,196,0,0.05)]" />

          <h3 className="text-xl font-black text-brand-white mb-2">
            Get a <span className="text-brand-yellow">Free</span> Roof Inspection Quote
          </h3>
          <p className="text-brand-white/50 text-sm mb-8">
            Fill in your details — we'll get back to you within 2 hours
          </p>

          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="First Name" className="bg-brand-black border border-brand-white/10 px-4 py-3 text-sm focus:border-brand-yellow outline-none transition-colors" />
              <input type="text" placeholder="Last Name" className="bg-brand-black border border-brand-white/10 px-4 py-3 text-sm focus:border-brand-yellow outline-none transition-colors" />
            </div>
            <input type="tel" placeholder="Phone Number" className="w-full bg-brand-black border border-brand-white/10 px-4 py-3 text-sm focus:border-brand-yellow outline-none transition-colors" />
            <input type="email" placeholder="Email Address" className="w-full bg-brand-black border border-brand-white/10 px-4 py-3 text-sm focus:border-brand-yellow outline-none transition-colors" />
            <select className="w-full bg-brand-black border border-brand-white/10 px-4 py-3 text-sm focus:border-brand-yellow outline-none transition-colors text-brand-white/50">
              <option>Select Service</option>
              <option>Repair</option>
              <option>Replacement</option>
              <option>Guttering</option>
              <option>Flat Roof</option>
              <option>Chimney</option>
              <option>Inspection</option>
              <option>Other</option>
            </select>
            <input type="text" placeholder="Postcode" className="w-full bg-brand-black border border-brand-white/10 px-4 py-3 text-sm focus:border-brand-yellow outline-none transition-colors" />
            <Button className="w-full py-4 mt-4">
              <Home size={18} />
              Get My Free Quote →
            </Button>
            <p className="text-center text-[0.7rem] text-brand-white/40 mt-4">
              🔒 100% free — no obligation, no call-out fee
            </p>
          </form>

          {/* Testimonial at bottom of form */}
          <div className="mt-8 pt-8 border-t border-brand-white/5">
            <div className="flex items-start gap-4">
              <img 
                src="https://picsum.photos/seed/client-hero/100/100" 
                alt="Client" 
                className="w-12 h-12 rounded-full object-cover grayscale border border-brand-yellow/30"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="flex text-brand-yellow gap-0.5 mb-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
                </div>
                <p className="text-brand-white/70 text-[0.75rem] italic leading-relaxed mb-2">
                  "Fastest response in Oxford. They fixed my leak within 3 hours of calling. Highly professional!"
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-brand-white font-bold text-[0.7rem] uppercase tracking-wider">David Harrison</span>
                  <span className="text-brand-white/30 text-[0.6rem] uppercase tracking-widest">— Feb 2026</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const TrustBar = () => {
  const items = [
    { icon: <Zap size={24} />, title: 'Fast Response', desc: 'On-site within 2–4 hours for emergencies' },
    { icon: <Ban size={24} />, title: 'No Call Out Fee', desc: 'We never charge just to show up' },
    { icon: <FileText size={24} />, title: 'Free Quotes', desc: 'Detailed written quotes, always free' },
    { icon: <PoundSterling size={24} />, title: 'Honest Pricing', desc: 'Transparent costs, zero hidden surprises' },
  ];

  return (
    <section className="bg-brand-yellow py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-0">
          {items.map((item, idx) => (
            <div key={idx} className={`flex items-center gap-4 px-8 ${idx !== items.length - 1 ? 'lg:border-r border-brand-black/10' : ''}`}>
              <div className="w-12 h-12 bg-brand-black rounded-full flex items-center justify-center text-brand-yellow shrink-0">
                {item.icon}
              </div>
              <div>
                <div className="text-brand-black font-black text-sm uppercase tracking-wider">{item.title}</div>
                <div className="text-brand-black/70 text-[0.7rem] font-medium leading-tight">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Reviews = () => {
  const reviews = [
    { name: 'Sarah Mitchell', loc: 'Headington', text: 'Full roof replacement after storm damage, same-day response, 2-day job, no surprises.', platform: 'Google' },
    { name: 'James Hartley', loc: 'Cowley', text: 'Leak repair, called 8am arrived 11am, professional & tidy, exact quote matched invoice.', platform: 'Checkatrade' },
    { name: 'Tom & Patricia Evans', loc: 'Summertown', text: 'Flat roof replacement, regular updates, clean finish, 10-year guarantee peace of mind.', platform: 'Trustpilot' },
    { name: 'Linda Graham', loc: 'Botley', text: 'Chimney diagnosed and fixed same afternoon, fair price, no mess.', platform: 'Google' },
    { name: 'Robert Clarke', loc: 'Abingdon', text: 'Full guttering replacement, quick & efficient, solved long-standing problem.', platform: 'Checkatrade' },
    { name: 'Anna & Will Fletcher', loc: 'Witney', text: 'Emergency call-out after tree branch damage, made weathertight same evening, professional calm response.', platform: 'Google' },
  ];

  return (
    <section className="bg-brand-black-soft py-16 relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-1/2 h-full diagonal-stripes opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionLabel>Customer Reviews</SectionLabel>
            <h2 className="text-brand-white font-black text-3xl md:text-5xl leading-tight">
              What Your Neighbours <br />
              <span className="text-brand-yellow">Have to Say</span>
            </h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-6 bg-brand-black p-6 border-l-4 border-brand-yellow shadow-2xl"
          >
            <div className="text-4xl font-black text-brand-yellow">4.9</div>
            <div className="h-10 w-px bg-brand-white/10 mx-2" />
            <div>
              <div className="flex text-brand-yellow gap-1 mb-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <div className="text-[0.6rem] text-brand-white/50 font-black uppercase tracking-[0.2em]">Based on 120+ Verified Reviews</div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-brand-black p-6 border border-brand-white/5 relative group transition-all duration-500 hover:border-brand-yellow/40 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] flex flex-col"
            >
              {/* Card Accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-brand-yellow scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              
              <Quote className="absolute top-6 right-6 text-brand-white/5 w-12 h-12 group-hover:text-brand-yellow/10 transition-colors duration-500" />
              
              <div className="flex text-brand-yellow gap-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
              </div>
              
              <p className="text-brand-white/90 italic text-sm mb-6 leading-relaxed relative z-10">
                "{rev.text}"
              </p>
              
              <div className="flex items-center gap-3 mt-auto">
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-br from-brand-yellow to-brand-yellow-bright rounded-full flex items-center justify-center text-brand-black font-black text-xs shadow-lg">
                    {rev.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-brand-black rounded-full p-0.5">
                    <CheckCircle2 size={12} className="text-brand-yellow fill-brand-black" />
                  </div>
                </div>
                
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-brand-white font-bold text-xs tracking-tight truncate">{rev.name}</span>
                  </div>
                  <div className="text-brand-white/40 text-[0.6rem] font-bold uppercase tracking-widest flex items-center gap-1">
                    <MapPin size={8} className="text-brand-yellow" />
                    {rev.loc}
                  </div>
                </div>
                
                <div className="ml-auto shrink-0">
                  <div className="px-2 py-0.5 bg-brand-black-soft border border-brand-white/10 rounded text-[0.55rem] font-black uppercase tracking-widest text-brand-white/60 group-hover:text-brand-yellow group-hover:border-brand-yellow/30 transition-colors">
                    {rev.platform}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutUs = () => {
  const checklist = [
    'Fully Insured & Certified',
    '10-Year Workmanship Guarantee',
    'Free No-Obligation Quotes',
    '24/7 Emergency Response',
    'No Call-Out Fee Ever',
    'Clean & Tidy Every Time',
    'Checkatrade Approved',
    'Honest Transparent Pricing'
  ];

  return (
    <section id="about" className="bg-brand-black py-40 overflow-hidden relative">
      {/* Decorative Background Text */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/4 text-[20rem] font-black text-brand-white/[0.02] select-none pointer-events-none uppercase tracking-tighter whitespace-nowrap">
        Oxford Local
      </div>

      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-32 items-center relative z-10">
        {/* Left Image Column */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Decorative Frame */}
          <div className="absolute -top-6 -left-6 w-32 h-32 border-t-4 border-l-4 border-brand-yellow/30 pointer-events-none" />
          <div className="absolute -bottom-6 -right-6 w-32 h-32 border-b-4 border-r-4 border-brand-yellow/30 pointer-events-none" />
          
          <div className="aspect-[4/5] bg-brand-black-soft border border-brand-white/10 relative overflow-hidden shadow-2xl group">
            <img 
              src="https://picsum.photos/seed/roofing-oxford-team/800/1000" 
              alt="Oxford Roofing Experts Team" 
              className="w-full h-full object-cover opacity-70 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-out"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-80" />
            
            {/* Floating Badge */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute bottom-10 left-10 right-10 bg-brand-black/80 backdrop-blur-md border border-brand-yellow/30 p-6 flex items-center gap-6"
            >
              <div className="w-16 h-16 bg-brand-yellow flex items-center justify-center text-brand-black shrink-0">
                <Award size={32} />
              </div>
              <div>
                <div className="text-brand-white font-black text-xl uppercase tracking-tight">Checkatrade</div>
                <div className="text-brand-yellow text-[0.65rem] font-black uppercase tracking-[0.2em]">Verified Excellence</div>
              </div>
            </motion.div>
          </div>

          {/* Years Badge */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="absolute -top-10 -right-10 bg-brand-yellow p-8 text-brand-black font-black text-center shadow-[0_20px_40px_rgba(245,196,0,0.2)] z-20"
          >
            <div className="text-5xl leading-none mb-1">15+</div>
            <div className="text-[0.65rem] uppercase tracking-[0.15em] font-black leading-tight">Years Serving<br />Oxfordshire</div>
          </motion.div>
        </motion.div>

        {/* Right Content Column */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <SectionLabel>Oxford's Trusted Local Roofers</SectionLabel>
          <h2 className="text-brand-white font-black text-3xl md:text-5xl mb-8 leading-[1.1]">
            Your Home Protected By <br />
            <span className="text-brand-yellow">Oxford's Finest</span>
          </h2>
          
          <div className="space-y-6 text-brand-white/70 text-lg mb-12 leading-relaxed max-w-xl">
            <p>Founded 15+ years ago in Oxford, we've built our reputation on quality, honesty, and local expertise.</p>
            <p>As a family-run business, every team member lives locally and takes immense pride in protecting the homes of our community.</p>
            <p>From Headington to Abingdon, Cowley to Witney, we cover the entire Oxfordshire area with a focus on speed and reliability.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-10 mb-16">
            {checklist.map((item, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx, duration: 0.4 }}
                className="flex items-center gap-4 group"
              >
                <div className="w-6 h-6 bg-brand-black-light border border-brand-yellow/30 rounded-full flex items-center justify-center text-brand-yellow shrink-0 group-hover:bg-brand-yellow group-hover:text-brand-black transition-colors duration-300">
                  <CheckCircle2 size={14} />
                </div>
                <span className="text-brand-white text-sm font-bold tracking-tight group-hover:text-brand-yellow transition-colors duration-300">{item}</span>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-6">
            <Button className="px-12 py-5 text-sm">
              Meet the Team <ArrowRight size={18} />
            </Button>
            <div className="flex items-center gap-4 px-6">
              <div className="flex -space-x-3">
                {[1, 2, 3].map(i => (
                  <img 
                    key={i}
                    src={`https://picsum.photos/seed/worker-${i}/100/100`} 
                    className="w-10 h-10 rounded-full border-2 border-brand-black object-cover"
                    alt="Team Member"
                  />
                ))}
              </div>
              <div className="text-[0.65rem] text-brand-white/40 font-black uppercase tracking-widest">
                Expert Local <br />
                Craftsmen
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { icon: <Home size={32} />, title: 'Roof Repairs', desc: 'broken/missing tiles, leaks, storm damage, fast diagnosis' },
    { icon: <Hammer size={32} />, title: 'Roof Replacement', desc: 'full strip-out to finish, premium materials, 10-year guarantee' },
    { icon: <Construction size={32} />, title: 'Flat Roofing', desc: 'GRP fibreglass, EPDM rubber, felt systems, extensions & garages' },
    { icon: <Droplets size={32} />, title: 'Guttering', desc: 'cleaning, repair, replacement, all types of guttering and downpipes' },
    { icon: <Users size={32} />, title: 'Chimney Repairs', desc: 'pointing, flashing, capping, full stack repairs' },
    { icon: <Search size={32} />, title: 'Roof Inspections', desc: 'written report, photographic evidence, pre-purchase surveys' },
  ];

  const areas = [
    'Oxford City Centre', 'Headington', 'Cowley', 'Summertown', 'Botley', 'Rose Hill', 'Abingdon', 'Witney', 'Banbury', 'Bicester', 'Didcot', 'Kidlington', 'Carterton', 'Wantage', 'Thame', 'Chipping Norton', 'Faringdon', 'Woodstock'
  ];

  return (
    <section id="services" className="bg-brand-black-soft py-40">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-24">
          <SectionLabel>What We Do</SectionLabel>
          <h2 className="text-brand-white font-black text-3xl md:text-5xl mb-8">
            Expert Roofing Services & <br />
            <span className="text-brand-yellow">What We Cover</span>
          </h2>
          <p className="text-brand-white/50 max-w-2xl mx-auto text-lg leading-relaxed">
            From a single broken tile to a full roof replacement, our expert Oxford roofers handle every roofing challenge with skill, speed, and care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-24">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -4 }}
              className="bg-brand-black p-10 border border-brand-white/5 relative overflow-hidden group"
            >
              <div className="text-brand-yellow mb-6 group-hover:scale-110 transition-transform duration-500">
                {service.icon}
              </div>
              <h3 className="text-brand-white font-black text-xl mb-4 uppercase tracking-tight">{service.title}</h3>
              <p className="text-brand-white/40 text-sm leading-relaxed">{service.desc}</p>
              
              {/* Bottom Border Slide */}
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-brand-yellow transition-all duration-500 group-hover:w-full" />
            </motion.div>
          ))}
        </div>

        <div className="bg-brand-black p-12 border border-brand-white/5 text-center">
          <div className="flex items-center justify-center gap-3 mb-10">
            <MapPin className="text-brand-yellow" />
            <span className="text-brand-white font-black uppercase tracking-widest text-sm">Areas We Cover Across Oxfordshire</span>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {areas.map((area) => (
              <span key={area} className="px-5 py-3 border border-brand-yellow/30 text-brand-yellow text-[0.7rem] font-bold uppercase tracking-widest hover:bg-brand-yellow hover:text-brand-black transition-all cursor-default">
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    { title: 'Full Roof Replacement', loc: 'Headington', size: 'large', type: 'Residential' },
    { title: 'GRP Flat Roof', loc: 'Cowley', size: 'small', type: 'Flat Roof' },
    { title: 'Full Guttering', loc: 'Summertown', size: 'small', type: 'Maintenance' },
    { title: 'Chimney Repoint', loc: 'Abingdon', size: 'small', type: 'Repair' },
    { title: 'Storm Repair', loc: 'Botley', size: 'small', type: 'Emergency' },
  ];

  return (
    <section id="projects" className="bg-brand-black py-32 relative overflow-hidden">
      {/* Decorative Background Text */}
      <div className="absolute bottom-0 right-0 translate-y-1/4 translate-x-1/4 text-[25rem] font-black text-brand-white/[0.01] select-none pointer-events-none uppercase tracking-tighter whitespace-nowrap z-0">
        Portfolio
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionLabel>Our Work</SectionLabel>
            <h2 className="text-brand-white font-black text-4xl md:text-6xl mb-6 leading-tight">
              Completed Roofing <br />
              <span className="text-brand-yellow">Projects</span>
            </h2>
            <p className="text-brand-white/40 max-w-xl text-lg leading-relaxed">
              Real results from real Oxford homes. Every project delivered on time, on budget, and built to last.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Button variant="outline" className="group px-12 py-5">
              View All Projects <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[250px]">
          {projects.map((proj, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className={`relative bg-brand-black-soft border border-brand-white/5 overflow-hidden group cursor-pointer shadow-2xl ${
                proj.size === 'large' 
                  ? 'md:col-span-2 md:row-span-2' 
                  : 'md:col-span-1 md:row-span-1'
              }`}
            >
              <img 
                src={`https://picsum.photos/seed/roof-project-${idx}/1200/1200`} 
                alt={proj.title} 
                className="w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-80 group-hover:scale-110 transition-all duration-1000 ease-out"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
              
              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-2 py-0.5 bg-brand-yellow text-brand-black text-[0.55rem] font-black uppercase tracking-widest">
                      {proj.type}
                    </span>
                    <div className="h-px w-8 bg-brand-white/20" />
                  </div>
                  <h3 className="text-brand-white text-2xl font-black uppercase tracking-tight mb-1 group-hover:text-brand-yellow transition-colors">
                    {proj.loc}
                  </h3>
                  <p className="text-brand-white/40 text-[0.65rem] font-black uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {proj.title}
                  </p>
                </div>
              </div>

              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-brand-yellow/0 group-hover:border-brand-yellow/40 transition-all duration-500 m-4" />
              
              {/* Expand Icon */}
              <div className="absolute top-6 left-6 w-10 h-10 bg-brand-yellow rounded-full flex items-center justify-center text-brand-black scale-0 group-hover:scale-100 transition-transform duration-500 delay-150 shadow-xl">
                <Search size={18} />
              </div>
            </motion.div>
          ))}
          
          {/* Call to Action Grid Item */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="md:col-span-1 md:row-span-1 bg-brand-yellow p-8 flex flex-col justify-center items-center text-center group cursor-pointer"
          >
            <Construction size={40} className="text-brand-black mb-4 group-hover:rotate-12 transition-transform duration-500" />
            <div className="text-brand-black font-black text-xl uppercase leading-tight mb-2">
              Your Project <br /> Next?
            </div>
            <div className="text-brand-black/60 text-[0.6rem] font-black uppercase tracking-widest">
              Get a Free Quote
            </div>
            <div className="mt-6 w-10 h-10 rounded-full border-2 border-brand-black flex items-center justify-center group-hover:bg-brand-black group-hover:text-brand-yellow transition-all duration-300">
              <ArrowRight size={16} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const FriendlyRepairs = () => {
  return (
    <section className="bg-brand-yellow py-40 relative overflow-hidden">
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="black" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-32 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block bg-brand-black text-brand-yellow px-4 py-1 text-[0.65rem] font-black uppercase tracking-[0.3em] mb-6">
            Why Oxford Chooses Us
          </span>
          <h2 className="text-brand-black font-black text-4xl md:text-6xl mb-8 leading-[1.1]">
            Friendly Roof Repairs <br />
            <span className="opacity-60">You Can Rely On</span>
          </h2>
          <div className="w-20 h-1.5 bg-brand-black mb-10" />
          <p className="text-brand-black/80 text-xl mb-12 leading-relaxed font-medium italic border-l-4 border-brand-black/20 pl-8">
            "We know that having strangers on your roof can feel stressful. That's why every Oxford Roofing Experts team member is vetted, DBS-checked, and trained to treat your home with the same respect they'd want for their own. No mess. No fuss. Just brilliant roofing done right — the first time, every time."
          </p>
          <Button variant="black" className="px-12 py-5 text-sm group">
            <Home size={18} className="group-hover:rotate-12 transition-transform" />
            Book a Free Roof Inspection
          </Button>
        </motion.div>

        <div className="grid gap-6">
          {[
            { num: '500+', label: 'Happy Customers', icon: <Users size={24} /> },
            { num: '15yr', label: 'Local Experience', icon: <MapPin size={24} /> },
            { num: '10yr', label: 'Workmanship Guarantee', icon: <ShieldCheck size={24} /> },
          ].map((stat, idx) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ x: 10 }}
              className="bg-brand-black p-10 flex items-center justify-between border-l-8 border-brand-black group hover:bg-brand-black-light transition-all duration-300 shadow-xl"
            >
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-brand-yellow/10 rounded-full flex items-center justify-center text-brand-yellow group-hover:scale-110 transition-transform duration-500">
                  {stat.icon}
                </div>
                <div>
                  <div className="text-brand-yellow text-4xl font-black mb-1 tracking-tighter">{stat.num}</div>
                  <div className="text-brand-white/40 text-[0.7rem] font-black uppercase tracking-[0.2em]">{stat.label}</div>
                </div>
              </div>
              <ArrowRight className="text-brand-yellow opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FreeInspection = () => {
  return (
    <section className="bg-brand-black-soft py-32">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <SectionLabel>Free Inspection</SectionLabel>
        <h2 className="text-brand-white font-black text-3xl md:text-5xl mb-8">
          Get a Free Roof <br />
          Inspection <span className="text-brand-yellow">Quote</span>
        </h2>
        <p className="text-brand-white/50 text-lg mb-20 leading-relaxed">
          No call-out fee. No obligation. Just an honest assessment from Oxford's roofing experts. We'll respond within 2 hours.
        </p>

        <div className="bg-brand-black p-10 md:p-16 border border-brand-white/5 text-left shadow-2xl">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[0.6rem] uppercase font-black tracking-widest text-brand-white/40">First Name</label>
              <input type="text" className="w-full bg-brand-black-soft border border-brand-white/10 px-4 py-3 text-sm focus:border-brand-yellow outline-none transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-[0.6rem] uppercase font-black tracking-widest text-brand-white/40">Last Name</label>
              <input type="text" className="w-full bg-brand-black-soft border border-brand-white/10 px-4 py-3 text-sm focus:border-brand-yellow outline-none transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-[0.6rem] uppercase font-black tracking-widest text-brand-white/40">Phone</label>
              <input type="tel" className="w-full bg-brand-black-soft border border-brand-white/10 px-4 py-3 text-sm focus:border-brand-yellow outline-none transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-[0.6rem] uppercase font-black tracking-widest text-brand-white/40">Email</label>
              <input type="email" className="w-full bg-brand-black-soft border border-brand-white/10 px-4 py-3 text-sm focus:border-brand-yellow outline-none transition-colors" />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-[0.6rem] uppercase font-black tracking-widest text-brand-white/40">Property Address</label>
              <input type="text" className="w-full bg-brand-black-soft border border-brand-white/10 px-4 py-3 text-sm focus:border-brand-yellow outline-none transition-colors" />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-[0.6rem] uppercase font-black tracking-widest text-brand-white/40">Service Required</label>
              <select className="w-full bg-brand-black-soft border border-brand-white/10 px-4 py-3 text-sm focus:border-brand-yellow outline-none transition-colors text-brand-white/50">
                <option>Select Service</option>
                <option>Repair</option>
                <option>Replacement</option>
                <option>Guttering</option>
                <option>Flat Roof</option>
                <option>Chimney</option>
                <option>Inspection</option>
                <option>Other</option>
              </select>
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-[0.6rem] uppercase font-black tracking-widest text-brand-white/40">Message</label>
              <textarea rows={4} className="w-full bg-brand-black-soft border border-brand-white/10 px-4 py-3 text-sm focus:border-brand-yellow outline-none transition-colors" />
            </div>
            <Button className="md:col-span-2 py-5 text-sm">
              Get My Free Quote →
            </Button>
            <p className="md:col-span-2 text-center text-[0.7rem] text-brand-white/40">
              🔒 100% free — no obligation, no call-out fee
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const reasons = [
    { icon: <MapPin size={24} />, title: 'Genuinely Local', desc: 'live and work in Oxford, community reputation' },
    { icon: <Zap size={24} />, title: 'Emergency Response', desc: '24/7 cover, 2–4 hour on-site aim' },
    { icon: <PoundSterling size={24} />, title: 'No Hidden Costs', desc: 'fixed written quotes, no surprise add-ons' },
    { icon: <Award size={24} />, title: '10-Year Guarantee', desc: 'industry-leading workmanship warranty' },
    { icon: <ShieldCheck size={24} />, title: 'Fully Insured', desc: 'qualified, certified, public liability insurance' },
    { icon: <CheckCircle2 size={24} />, title: 'Checkatrade Approved', desc: 'independently verified, 120+ five-star reviews' },
  ];

  return (
    <section className="bg-brand-black py-40">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-24">
          <SectionLabel>Why Choose Us</SectionLabel>
          <h2 className="text-brand-white font-black text-3xl md:text-5xl mb-8 leading-tight">
            Reasons to Choose <br />
            <span className="text-brand-yellow">Oxford Roofing Experts</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-24">
          {reasons.map((reason, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -4 }}
              className="bg-brand-black-soft p-10 border border-brand-white/5 relative group"
            >
              <div className="absolute top-0 left-0 w-0 h-1 bg-brand-yellow transition-all duration-500 group-hover:w-full" />
              <div className="text-brand-white/10 font-black text-6xl absolute top-6 right-8 group-hover:text-brand-yellow/10 transition-colors">0{idx + 1}</div>
              <div className="text-brand-yellow mb-6">{reason.icon}</div>
              <h3 className="text-brand-white font-black text-lg mb-2 uppercase tracking-tight">{reason.title}</h3>
              <p className="text-brand-white/40 text-sm">{reason.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Button variant="outline" className="px-14 py-6">
            Get Your Free Roof Inspection →
          </Button>
        </div>
      </div>
    </section>
  );
};

const ContactUs = () => {
  return (
    <section id="contact" className="bg-brand-black-soft py-40">
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-24">
        {/* Info */}
        <div>
          <SectionLabel>Get in Touch</SectionLabel>
          <h2 className="text-brand-white font-black text-3xl md:text-5xl mb-8">
            Ready to Fix <br />
            Your <span className="text-brand-yellow">Roof?</span>
          </h2>
          <p className="text-brand-white/50 text-lg mb-12 max-w-md leading-relaxed">
            Whether it's a small leak or a major project, we're here to help. Contact us today for a free, no-obligation quote.
          </p>

          <div className="space-y-8">
            {[
              { icon: <Phone size={20} />, label: 'Phone', value: '01865 000 000' },
              { icon: <Mail size={20} />, label: 'Email', value: 'info@oxfordroofingexperts.co.uk' },
              { icon: <MapPin size={20} />, label: 'Address', value: 'Oxford, Oxfordshire, OX1 1AA' },
              { icon: <Clock size={20} />, label: 'Hours', value: 'Mon–Sat: 7am–7pm · Emergencies: 24/7' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-6">
                <div className="w-12 h-12 bg-brand-black border border-brand-white/10 flex items-center justify-center text-brand-yellow shrink-0">
                  {item.icon}
                </div>
                <div>
                  <div className="text-brand-white/40 text-[0.6rem] font-black uppercase tracking-widest mb-1">{item.label}</div>
                  <div className="text-brand-white font-bold text-sm md:text-base">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="bg-brand-black p-10 border border-brand-white/5">
          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[0.6rem] uppercase font-black tracking-widest text-brand-white/40">Name</label>
                <input type="text" className="w-full bg-brand-black-soft border border-brand-white/10 px-4 py-3 text-sm focus:border-brand-yellow outline-none transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-[0.6rem] uppercase font-black tracking-widest text-brand-white/40">Phone</label>
                <input type="tel" className="w-full bg-brand-black-soft border border-brand-white/10 px-4 py-3 text-sm focus:border-brand-yellow outline-none transition-colors" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[0.6rem] uppercase font-black tracking-widest text-brand-white/40">Email</label>
              <input type="email" className="w-full bg-brand-black-soft border border-brand-white/10 px-4 py-3 text-sm focus:border-brand-yellow outline-none transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-[0.6rem] uppercase font-black tracking-widest text-brand-white/40">Message</label>
              <textarea rows={5} className="w-full bg-brand-black-soft border border-brand-white/10 px-4 py-3 text-sm focus:border-brand-yellow outline-none transition-colors" />
            </div>
            <Button className="w-full py-6">
              Send Message <ArrowRight size={18} />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#050505] border-t-2 border-brand-yellow pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-brand-yellow clip-house flex items-center justify-center">
                <Home className="text-brand-black w-4 h-4" />
              </div>
              <div className="text-brand-white font-extrabold text-base leading-tight">
                Oxford <span className="text-brand-yellow">Roofing</span>
              </div>
            </div>
            <p className="text-brand-white/40 text-sm mb-8 leading-relaxed">
              Oxford's most trusted roofing company. Expert repairs, replacements, and guttering with a focus on quality and local service.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-brand-black-soft border border-brand-white/10 flex items-center justify-center text-brand-white hover:text-brand-yellow transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-brand-black-soft border border-brand-white/10 flex items-center justify-center text-brand-white hover:text-brand-yellow transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-brand-black-soft border border-brand-white/10 flex items-center justify-center text-brand-white hover:text-brand-yellow transition-colors">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-brand-white font-black uppercase tracking-widest text-xs mb-8">Services</h4>
            <ul className="space-y-4 text-brand-white/40 text-sm">
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Roof Repairs</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Roof Replacement</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Flat Roofing</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Guttering Services</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Chimney Repairs</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Roof Inspections</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Emergency Call-Out</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-brand-white font-black uppercase tracking-widest text-xs mb-8">Company</h4>
            <ul className="space-y-4 text-brand-white/40 text-sm">
              <li><a href="#" className="hover:text-brand-yellow transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Our Team</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Projects</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Reviews</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Areas We Cover</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-brand-white font-black uppercase tracking-widest text-xs mb-8">Contact</h4>
            <ul className="space-y-4 text-brand-white/40 text-sm">
              <li className="flex items-center gap-3"><Phone size={14} className="text-brand-yellow" /> 01865 000 000</li>
              <li className="flex items-center gap-3"><Mail size={14} className="text-brand-yellow" /> info@oxfordroofing.co.uk</li>
              <li className="flex items-center gap-3"><MapPin size={14} className="text-brand-yellow" /> Oxford, OX1 1AA</li>
              <li className="flex items-center gap-3"><Clock size={14} className="text-brand-yellow" /> Mon–Sat: 7am–7pm</li>
              <li className="flex items-center gap-3 font-bold text-brand-yellow"><Zap size={14} /> 24/7 Emergencies</li>
              <li className="pt-4"><Button className="w-full py-3">Free Quote</Button></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-brand-white/20 text-[0.7rem] uppercase tracking-widest font-bold">
            © 2026 Oxford Roofing Experts. All Rights Reserved.
          </div>
          <div className="flex items-center gap-6 grayscale opacity-30">
            <div className="text-[0.6rem] font-black tracking-widest border border-brand-white px-2 py-1">CHECKATRADE</div>
            <div className="text-[0.6rem] font-black tracking-widest border border-brand-white px-2 py-1">NFRC</div>
            <div className="text-[0.6rem] font-black tracking-widest border border-brand-white px-2 py-1">FULLY INSURED</div>
            <a href="#" className="text-[0.6rem] font-black tracking-widest hover:text-brand-white transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FloatingCTA = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <motion.a 
        href="tel:01865000000"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-brand-yellow text-brand-black px-6 py-3 rounded-full font-black text-xs uppercase tracking-widest shadow-2xl flex items-center gap-2"
      >
        <Phone size={16} />
        01865 000 000
      </motion.a>
      <motion.a 
        href="https://wa.me/01865000000"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-[#25D366] text-white px-6 py-3 rounded-full font-black text-xs uppercase tracking-widest shadow-2xl flex items-center gap-2"
      >
        <MessageSquare size={16} />
        WhatsApp Us
      </motion.a>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-yellow selection:text-brand-black">
      <Navbar />
      <Hero />
      <TrustBar />
      <Reviews />
      <AboutUs />
      <Services />
      <Projects />
      <FriendlyRepairs />
      <FreeInspection />
      <WhyChooseUs />
      <ContactUs />
      <Footer />
      <FloatingCTA />
    </div>
  );
}
