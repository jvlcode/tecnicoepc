import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import FooterTraffic, { FooterSky } from "./FooterTraffic";
import FooterSkyline from "./FooterSkyline";

export default function Footer() {
    return <footer id="contact" className="bg-slate-950 border-t border-slate-900 overflow-hidden relative">
        
        {/* Info Deck */}
        <div className="max-w-7xl mx-auto px-6 pt-20 pb-12 relative z-20 flex flex-col md:flex-row justify-between items-start gap-8 border-b border-slate-900">
          <div className="space-y-2">
            <div className="font-black text-3xl tracking-tight text-white">
              TECNICO <span className="text-[#0B6C98] font-light">EPC</span>
            </div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-sky-400/80 bg-sky-950/50 border border-sky-900/50 px-2.5 py-1 rounded-md inline-block">Engineering Excellence Operations</div>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed font-normal">
            Engineering and Management Consultancy specializing in high-compliance infrastructure setups, basic and detailed blueprints execution cycles globally.
          </p>
        </div>

        {/* PARALLAX CITY TRAFFIC INFRASTRUCTURE DESIGN LAYER */}
        <div className="relative h-64 w-full bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex items-end">
          
          {/* Neon Grid Mesh Glow Base */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(11,108,152,0.1)_0%,transparent_50%)] pointer-events-none" />

          <FooterSky />

          {/* Layer 1: city skyline with dimming window lights */}
          <FooterSkyline />

          {/* Layer 2: Central Floating Core Brand Monument */}
          <div className="absolute left-1/2 bottom-20 -translate-x-1/2 z-30">
            <motion.div whileHover={{ y: -4, scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/"
                aria-label="Tecnico EPC home"
                className="group relative block rounded-2xl border-4 border-slate-950 bg-yellow-300 shadow-[0_0_28px_rgba(234,179,8,0.35),0_14px_30px_rgba(0,0,0,0.6)] hover:shadow-[0_0_44px_rgba(234,179,8,0.65),0_18px_36px_rgba(0,0,0,0.6)] transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
              >
                <span className="relative block overflow-hidden rounded-xl px-10 py-2.5 text-center shadow-[inset_0_2px_0_rgba(255,255,255,0.7),inset_0_-4px_0_rgba(202,138,4,0.45)]">
                  {/* Light sweep across the face */}
                  <span className="tecnico-shine absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                  <span className="relative block text-xl font-black tracking-[0.28em] text-slate-950">
                    TECNICO
                  </span>
                  <span className="relative mt-0.5 flex items-center justify-center gap-2 text-[9px] font-black uppercase tracking-[0.35em] text-slate-950">
                    <span className="h-px w-5 bg-slate-950/60" />
                    EPC
                    <span className="h-px w-5 bg-slate-950/60" />
                  </span>
                </span>
              </Link>
            </motion.div>
          </div>

          {/* Layers 3 and 4: car and cyclist */}
          <FooterTraffic />

          {/* Layer 5: Realistic Dual-Lane Asphalt Structural Base */}
          <div className="w-full h-16 bg-slate-900 border-t border-slate-800 relative flex flex-col justify-center shadow-[inset_0_10px_20px_rgba(0,0,0,0.6)]">
            {/* Reflective Yellow Dotted Center Line Divider */}
            <div className="w-full border-t-2 border-dashed border-yellow-500/40 h-0"></div>
          </div>
        </div>

        {/* BOTTOM METADATA LEGAL ROW */}
        <div className="bg-slate-950 text-slate-500 text-xs py-6 relative z-40 border-t border-slate-900">
          <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="font-medium text-slate-400 text-center sm:text-left">
              &copy; {new Date().getFullYear()} Tecnico EPC Projects Global Pvt. Limited. All Rights Reserved.
            </div>
          </div>
        </div>

      </footer>
}