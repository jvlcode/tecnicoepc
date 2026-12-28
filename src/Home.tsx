// Premium Tecnico EPC Home.tsx
// React + TypeScript + Tailwind CSS + Framer Motion + Lucide Icons

import { useRef} from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useReducedMotion, useTransform } from "framer-motion";
import { ArrowRight, DraftingCompass, Droplets, FlaskConical, Fuel, GraduationCap, HardHat, Leaf, PackageCheck, Sparkles, Users } from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function Home() {

  
const industries = [
  {
    title: "Oil & Gas",
    icon: Fuel,
    subtitle: "Upstream & Downstream Engineering",
    image: import.meta.env.BASE_URL + "image5.webp"
  },
  {
    title: "Renewables",
    icon: Leaf,
    subtitle: "Process Optimization & Distillation",
    image: import.meta.env.BASE_URL + "image8.webp"
  },
  {
    title: "Petrochemical",
    icon: FlaskConical,
    subtitle: "Complex Polymer & Chemical Units",
    image: import.meta.env.BASE_URL + "image7.webp"
  },
  {
    title: "Water Treatment",
    icon: Droplets,
    subtitle: "Industrial Effluent & Desalination",
    image: import.meta.env.BASE_URL + "image4.webp"
  }
];


  const services = [
    { title: "Engineering Consultancy", text: "Basic and detailed engineering support for your project.", icon: DraftingCompass, to: "/engineering" },
    { title: "Procurement Management", text: "Sourcing and coordination of materials and equipment.", icon: PackageCheck, to: "/contact-us" },
    { title: "Training Services", text: "Skill-building programmes for technical teams.", icon: GraduationCap, to: "/contact-us" },
    { title: "Skilled Manpower Supply", text: "Experienced technical people for your site and office.", icon: Users, to: "/contact-us" },
    { title: "Construction Support", text: "Assistance from site work through to commissioning.", icon: HardHat, to: "/contact-us" },
  ];

  return (
    <div className="bg-slate-50 text-slate-800 font-sans antialiased selection:bg-[#0B6C98] selection:text-white scroll-smooth">
      
      {/* HEADER NAVBAR */}
      <Header/>

      {/* MODERN SPLIT HERO SECTION — IMAGE AS PRIMARY ATTRACTION */}
     <HeroSection/>

     {/* OVERVIEW SECTION */}
<section id="about" className="py-28 max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-16 items-center relative border-t border-slate-100">
  
  {/* Left Column: Image with Modern Accents (Spans 6 cols on large screens) */}
  <div className="lg:col-span-6 relative group">
    {/* Decorative Background Element */}
    <div className="absolute -inset-4 bg-gradient-to-tr from-[#0B6C98]/10 to-sky-400/10 rounded-[2.5rem] blur-lg transform group-hover:scale-105 transition-transform duration-500"></div>
    
    {/* Main Image Container */}
    <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-slate-200 aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3]">
      <img 
        src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1200" 
        alt="Oil and Gas Engineering Facility" 
        className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
      />
      {/* Subtle Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent"></div>
    </div>
    
    {/* Floating Experience/Stat Badge */}
    <div className="absolute -bottom-6 -right-4 bg-white p-4 sm:p-6 rounded-2xl shadow-xl shadow-slate-200/80 border border-slate-100 hidden sm:flex items-center gap-4">
      <div className="w-12 h-12 rounded-xl bg-sky-50 flex items-center justify-center text-[#0B6C98]">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-10.5h16.5M2.25 15.75h18.5m-18-10.5h16.5M14 3h4c.83 0 1.5.67 1.5 1.5v3c0 .83-.67 1.5-1.5 1.5h-4A1.5 1.5 0 0 1 12.5 7.5v-3C12.5 3.67 13.17 3 14 3Z" />
        </svg>
      </div>
      <div>
        <p className="text-2xl font-black text-slate-900">EPC</p>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Global Projects</p>
      </div>
    </div>
  </div>

  {/* Right Column: Content (Spans 6 cols on large screens) */}
  <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
    <div className="space-y-4">
      <span className="text-xs font-extrabold tracking-widest text-[#0B6C98] uppercase bg-sky-50 px-3 py-1.5 rounded-md inline-block">
        Corporate Profile
      </span>
      <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 leading-tight">
        Welcome To Our Company
      </h2>
      <div className="h-1.5 w-14 bg-gradient-to-r from-[#0B6C98] to-sky-400 rounded-full"></div>
    </div>

    <div className="bg-white border border-slate-200/60 rounded-3xl p-8 shadow-xl shadow-slate-100/70">
      <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-medium">
        <span className="text-slate-900 font-extrabold">Tecnico EPC Projects Global Pvt. Limited</span> is an Engineering and Management Consultancy specializing in comprehensive services for the Oil & Gas, Refining, Petrochemical, and Water Treatment industries. Their expertise lies in both Basic and Detailed Engineering.
      </p>
    </div>
  </div>

</section>

      {/* INDUSTRIES GLOWING GRID */}
     {/* INDUSTRIES SECTION */}
{/* REDESIGNED INDUSTRIES SECTION */}
<section id="industries" className="py-28 bg-slate-950 text-slate-100 relative overflow-hidden">
  <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#0B6C98]/20 rounded-full blur-[120px] pointer-events-none" />
  <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />
  <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-60" />

  <div className="max-w-7xl mx-auto px-6 relative z-10">
    <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="space-y-4">
        <span className="text-xs font-black tracking-[0.2em] text-sky-400 uppercase bg-sky-950/60 border border-sky-800/50 px-3 py-1.5 rounded-full inline-block">
          Market Segments
        </span>
        <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white">
          Industries{" "}
          <span className="bg-gradient-to-r from-sky-300 to-[#0B6C98] bg-clip-text text-transparent">We Serve</span>
        </h2>
      </div>
      <p className="max-w-md border-l-4 border-[#0B6C98] pl-4 text-slate-400 text-sm sm:text-base leading-relaxed font-medium">
        Delivering specialized engineering matrices and comprehensive technical consultation across critical heavy-industry sectors worldwide.
      </p>
    </div>

    {/* Panels widen on hover on large screens and stack on smaller ones */}
    <div className="flex flex-col gap-4 lg:h-[520px] lg:flex-row">
      {industries.map(({ title, subtitle, image, icon: Icon }, idx) => (
        <motion.div
          key={title}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: idx * 0.12 }}
          className="h-72 lg:h-auto lg:min-w-0 lg:flex-1 lg:transition-[flex-grow] lg:duration-500 lg:hover:grow-[2.2] lg:focus-within:grow-[2.2]"
        >
          <Link
            to="/contact-us"
            className="group relative flex h-full flex-col justify-end overflow-hidden rounded-3xl border border-white/10 p-6 shadow-2xl transition-colors duration-300 hover:border-sky-400/60"
          >
            <img
              src={image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover grayscale-[40%] transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
            <span className="absolute right-5 top-4 text-4xl font-black text-white/25 transition-colors group-hover:text-sky-300/70">0{idx + 1}</span>

            <div className="relative">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-sky-300 backdrop-blur-md transition-all duration-300 group-hover:border-transparent group-hover:bg-[#0B6C98] group-hover:text-white">
                <Icon size={22} />
              </span>
              <h3 className="text-2xl font-black tracking-tight text-white">{title}</h3>
              <p className="mt-1 text-xs font-semibold text-slate-300">{subtitle}</p>
              <span className="mt-4 inline-flex items-center gap-2 whitespace-nowrap text-xs font-bold uppercase tracking-wider text-sky-300">
                Enquire now
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </span>
              <span className="mt-4 block h-1 w-10 rounded-full bg-sky-400 transition-all duration-500 group-hover:w-full" />
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  </div>
</section>

      {/* ADDITIONAL SERVICES PLATFORM */}
      <section id="services" className="scroll-mt-20 relative overflow-hidden bg-gradient-to-b from-white to-sky-50/60 py-28">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(11,108,152,0.08)_1.5px,transparent_1.5px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="mb-14 text-center space-y-3">
            <span className="text-xs font-extrabold tracking-widest text-[#0B6C98] uppercase bg-sky-100/70 px-3 py-1.5 rounded-full inline-block">Core Capabilities</span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900">
              Additional <span className="bg-gradient-to-r from-[#0B6C98] to-sky-500 bg-clip-text text-transparent">Services</span>
            </h2>
            <div className="mx-auto h-1.5 w-16 rounded-full bg-gradient-to-r from-[#0B6C98] to-sky-400" />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ title, text, icon: Icon, to }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.12 }}
              >
                <Link
                  to={to}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#0B6C98]/40 hover:shadow-2xl hover:shadow-[#0B6C98]/15"
                >
                  <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#0B6C98] to-sky-400 transition-transform duration-500 group-hover:scale-x-100" />
                  <span className="absolute right-6 top-4 text-5xl font-black text-slate-100 transition-colors group-hover:text-sky-100">0{index + 1}</span>
                  <span className="relative mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-[#0B6C98] transition-all duration-300 group-hover:rotate-3 group-hover:bg-[#0B6C98] group-hover:text-white">
                    <Icon size={26} />
                  </span>
                  <h3 className="relative text-lg font-black tracking-tight text-slate-900">{title}</h3>
                  <p className="relative mt-2 flex-1 text-sm leading-relaxed text-slate-500">{text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B6C98]">
                    {to === "/engineering" ? "Learn more" : "Enquire"}
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </motion.div>
            ))}

            {/* Sixth tile completes the grid */}
            <Link
              to="/services"
              className="group flex flex-col justify-between gap-8 rounded-3xl bg-gradient-to-br from-[#0B6C98] to-slate-950 p-8 text-white shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <h3 className="text-2xl font-black leading-snug">See everything we can do for your project</h3>
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#0B6C98]">
                All Services
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* HIGHLY-ATTRACTIVE CITY TRAFFIC FOOTER */}
      <Footer/>

    </div>
  );
}

function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  
  // Track scroll position metrics purely for this component's viewport frame
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Layer 1: Cinematic Background Image Parallax Space
  const yImage = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const scaleImage = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  
  // Layer 2: Decoupled Floating Text Card Parallax (Creates physical space depth)
  const yPanel = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const opacityPanel = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section 
      ref={containerRef}
      id="home" 
      className="relative h-[calc(100svh-5rem)] min-h-[600px] w-full overflow-hidden bg-slate-950 flex items-end pb-12 lg:pb-16"
    >
      
      {/* 1. CINEMATIC BACKGROUND CANVAS — GRADED FOR DEEP SEA INFRASTRUCTURE */}
      <motion.div 
        style={{ y: yImage, scale: scaleImage }}
        className="absolute inset-0 z-0 origin-bottom pointer-events-none"
      >
        {/* Slow continuous zoom in and out */}
        <motion.div
          style={{ backgroundImage: `url('${import.meta.env.BASE_URL}image3.webp')` }}
          animate={reduceMotion ? undefined : { scale: [1, 1.15, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 bg-cover bg-center filter brightness-90 contrast-[1.08] saturate-[1.2] hue-rotate-[4deg]"
        />
      </motion.div>
      
      {/* 2. INDUSTRIAL GEOMETRIC LATTICE (Adds structural blueprint aesthetics) */}
      <div className="absolute inset-0 z-10 bg-[radial-gradient(rgba(14,165,233,0.15)_1.5px,transparent_1.5px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_bottom_left,black_20%,transparent_75%)] pointer-events-none" />

      {/* 3. LIGHT-SHIELD SHADOW COATINGS (Guarantees zero legibility loss across screen scales) */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent opacity-95"></div>
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-slate-950/60 via-slate-900/10 to-transparent opacity-80"></div>

      {/* 4. CONTENT ALIGNMENT CORE */}
      <div className="max-w-7xl mx-auto px-6 w-full relative z-20">
        <motion.div style={{ y: yPanel, opacity: opacityPanel }} className="max-w-3xl space-y-4 sm:space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-slate-950/50 backdrop-blur-md border border-sky-400/30 px-3 sm:px-4 py-2 rounded-full text-[9px] sm:text-xs font-bold text-sky-300 uppercase tracking-wide sm:tracking-widest"
          >
            <Sparkles size={13} className="text-sky-400 animate-pulse" />
            Engineering • Procurement • Construction
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.18] drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]"
          >
            To Provide Quality, Time Innovative &{" "}
            <span className="bg-gradient-to-r from-sky-300 via-sky-400 to-cyan-200 bg-clip-text text-transparent">
              Cost Effective Engineering Solution
            </span>{" "}
            To Achieve Client Satisfaction
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="max-w-xl border-l-4 border-sky-400 pl-4 text-sm sm:text-base text-slate-200 leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
          >
            Engineering and Management Consultancy specializing in Oil & Gas, Refining, Petrochemical and Water Treatment industries.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="flex flex-wrap gap-3"
          >
            <a
              href="#services"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#0B6C98] to-sky-500 px-5 sm:px-7 py-3 sm:py-3.5 text-sm font-bold text-white shadow-[0_12px_30px_rgba(14,165,233,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(14,165,233,0.55)]"
            >
              Explore Services
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
            </a>
            <Link
              to="/contact-us"
              className="inline-flex items-center rounded-full border border-white/30 bg-white/10 px-5 sm:px-7 py-3 sm:py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-slate-950"
            >
              Contact Us
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}