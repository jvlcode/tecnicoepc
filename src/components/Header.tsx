import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom"; 
import { ArrowRight, Menu, X } from "lucide-react"; 

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 8);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fully updated layout array reflecting your exact HTML input structure
  const navItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about-us" },
    {
      name: "Services",
      path: "/services",
      submenu: [
        { 
          name: "Sustainability Consulting", 
          path: "/services",
          hasNested: true,
          nestedMenu: [
            { name: "Environmental Factor", path: "/environmental-factors" },
            { name: "Social Factors", path: "/social-factors" },
            { name: "Governance Factors", path: "/governance-factors" }
          ]
        },
        { name: "Engineering", path: "/engineering" },
        { name: "Enterprise Asset Management", path: "/enterprise-asset-management" },
        { name: "Risk Management", path: "/risk-management" },
      ],
    },
    {
      name: "Projects",
      path: "/engineering-project",
      submenu: [
        { name: "Engineering Projects", path: "/engineering-project" },
        { name: "Data Management Project", path: "/data-management-project" },
        { name: "Risk Management Project", path: "/risk-management-project" }
      ]
    },
    { name: "Careers", path: "/careers" },
    { name: "Contact Us", path: "/contact-us" },
  ];

  return (
    <header
      className={`sticky top-0 backdrop-blur-xl z-50 border-b transition-all duration-300 ${
        scrolled ? "bg-white border-slate-200 shadow-[0_8px_30px_rgba(15,23,42,0.08)]" : "bg-white border-slate-100"
      }`}
    >
      {/* Brand accent line */}
      <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0B6C98] via-sky-400 to-[#0B6C98]" />
      <div className="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between">
        
        {/* Left Side: Logo */}
        <div className="flex items-center gap-3 group cursor-pointer flex-1 justify-start">
        
          <div>
            <a href={`${import.meta.env.BASE_URL}`}>
              <img
                src={`${import.meta.env.BASE_URL +"logo.png"}`}
                alt="Tecnico EPC Logo"
                className="h-11 w-auto object-contain mix-blend-multiply "
              />
            </a>
            <div className="text-[9px] uppercase font-bold tracking-widest text-slate-400">Engineering Excellence</div>
          </div>
        </div>

        {/* Center: Main Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 font-bold text-sm text-slate-600 relative mx-auto h-full">
          {navItems.filter((item) => item.path !== "/contact-us").map((item) => (
            <div key={item.name} className="relative group flex items-center h-full">
              <NavLink
                to={item.path}
                className={({ isActive }) => `
                  flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 transition-colors duration-200
                  ${isActive || item.submenu?.some((sub) => sub.path === pathname || sub.nestedMenu?.some((n) => n.path === pathname))
                    ? "bg-[#0B6C98]/10 text-[#0B6C98]"
                    : "hover:bg-slate-100 hover:text-[#0B6C98]"}
                `}
              >
                <span>{item.name}</span>
                {item.submenu && (
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-slate-400 group-hover:text-[#0B6C98] transition-transform duration-300 group-hover:rotate-180"><path d="m6 9 6 6 6-6"/></svg>
                )}
              </NavLink>

              {/* LEVEL 1: Submenu Dropdown Container */}
              {item.submenu && (
                <div className="absolute left-0 top-[calc(100%-10px)] opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto group-hover:top-full transition-all duration-300 cubic-bezier(0.16, 1, 0.3, 1) w-64 z-50 pt-2">
                  <div className="bg-white/95 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] rounded-xl border border-slate-100 p-2">
                    <ul className="flex flex-col gap-0.5">
                      {item.submenu.map((sub) => (
                        <li key={sub.name} className="relative group/sub">
                          <NavLink
                            to={sub.path}
                            className="group/item relative flex items-center justify-between px-4 py-3 rounded-lg text-slate-600 font-semibold text-xs transition-all duration-300 hover:text-[#0B6C98] overflow-hidden"
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-slate-50 to-slate-100/50 scale-x-0 origin-left group-hover/item:scale-x-100 transition-transform duration-300 ease-out -z-10" />
                            
                            <div className="flex items-center gap-1.5 transition-transform duration-300 transform group-hover/item:translate-x-1">
                              <span className="w-1 h-1 rounded-full bg-[#0B6C98] scale-0 group-hover/item:scale-100 transition-transform duration-200" />
                              <span>{sub.name}</span>
                            </div>

                            {/* Arrow if Level 2 exists */}
                            {sub.hasNested && (
                              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-slate-400 group-hover/item:text-[#0B6C98] transition-transform group-hover/item:translate-x-0.5"><path d="m9 18 6-6-6-6"/></svg>
                            )}
                          </NavLink>

                          {/* LEVEL 2: Nested Submenu (e.g., Environmental, Social, Governance) */}
                          {sub.hasNested && (
                            <div className="absolute left-[calc(100%-10px)] top-0 opacity-0 pointer-events-none group-hover/sub:opacity-100 group-hover/sub:pointer-events-auto group-hover/sub:left-full transition-all duration-300 cubic-bezier(0.16, 1, 0.3, 1) w-56 pl-2">
                              <div className="bg-white/95 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] rounded-xl border border-slate-100 p-2">
                                <ul className="flex flex-col gap-0.5">
                                  {sub.nestedMenu.map((nestedItem) => (
                                    <li key={nestedItem.name}>
                                      <NavLink
                                        to={nestedItem.path}
                                        className="group/nested relative block px-4 py-2.5 rounded-md text-slate-600 font-semibold text-[11px] transition-all duration-300 hover:text-[#0B6C98] overflow-hidden"
                                      >
                                        <div className="absolute inset-0 bg-gradient-to-r from-slate-50 to-slate-100/50 scale-x-0 origin-left group-hover/nested:scale-x-100 transition-transform duration-300 ease-out -z-10" />
                                        <div className="flex items-center gap-1.5 transition-transform duration-300 transform group-hover/nested:translate-x-1">
                                          <span className="w-1 h-1 rounded-full bg-[#0B6C98] scale-0 group-hover/nested:scale-100 transition-transform duration-200" />
                                          <span>{nestedItem.name}</span>
                                        </div>
                                      </NavLink>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right Side: contact call to action */}
        <div className="hidden lg:flex flex-1 justify-end">
          <Link
            to="/contact-us"
            className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#0B6C98] to-sky-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#0B6C98]/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#0B6C98]/35"
          >
            Contact Us
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>


        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors border border-slate-200/50"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Flyout Dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-20 left-0 w-full bg-white/95 backdrop-blur-2xl border-b border-slate-200 shadow-2xl px-6 py-6 lg:hidden flex flex-col gap-4 max-h-[85vh] overflow-y-auto">
          {navItems.map((item) => (
            <div key={item.name} className="flex flex-col">
              <NavLink
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-bold text-slate-700 hover:text-[#0B6C98] py-2 border-b border-slate-50"
              >
                {item.name}
              </NavLink>
              
              {/* Mobile Level 1 Submenu */}
              {item.submenu && (
                <div className="pl-4 flex flex-col border-l border-slate-100 mt-1 gap-1">
                  {item.submenu.map((sub) => (
                    <div key={sub.name} className="flex flex-col">
                      <NavLink
                        to={sub.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-sm font-semibold text-slate-500 hover:text-[#0B6C98] py-1.5 transition-colors"
                      >
                        {sub.name}
                      </NavLink>
                      
                      {/* Mobile Level 2 Nested Submenu */}
                      {sub.hasNested && (
                        <div className="pl-4 flex flex-col border-l border-slate-200/60 mt-0.5 gap-0.5">
                          {sub.nestedMenu.map((nestedItem) => (
                            <NavLink
                              key={nestedItem.name}
                              to={nestedItem.path}
                              onClick={() => setMobileMenuOpen(false)}
                              className="text-xs font-medium text-slate-400 hover:text-[#0B6C98] py-1"
                            >
                              {nestedItem.name}
                            </NavLink>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}