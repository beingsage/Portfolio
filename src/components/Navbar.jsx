import React, { useEffect, useState } from "react";

import { styles } from "../styles";
import { navLinks } from "../constants";
import { menu, close } from "../assets";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (title) => {
    setActive(title);
    setToggle(false);
  };

  return (
    <nav className={`${styles.paddingX} fixed top-0 z-20 flex w-full items-center py-4 transition-colors ${scrolled ? "bg-primary/95 backdrop-blur" : "bg-transparent"}`}>
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <a href="#top" className="flex items-center gap-3" onClick={() => { setActive(""); window.scrollTo(0, 0); }}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#915EFF]/20 text-sm font-bold text-[#d9ceff]" aria-hidden="true">SS</span>
          <span className="text-sm font-bold text-white sm:text-base">Sujal Srivastava</span>
        </a>

        <ul className="hidden list-none flex-row gap-4 xl:flex">
          {navLinks.map((nav) => (
            <li key={nav.id} className={`${active === nav.title ? "text-white" : "text-secondary"} cursor-pointer text-sm font-medium transition hover:text-white`} onClick={() => handleNav(nav.title)}>
              <a href={`#${nav.id}`}>{nav.title}</a>
            </li>
          ))}
        </ul>

        <div className="relative flex xl:hidden">
          <button type="button" aria-label={toggle ? "Close navigation menu" : "Open navigation menu"} aria-expanded={toggle} onClick={() => setToggle(!toggle)} className="rounded-lg p-2 hover:bg-white/10">
            <img src={toggle ? close : menu} alt="" className="h-7 w-7 object-contain" />
          </button>
          {toggle && (
            <div className="black-gradient absolute right-0 top-14 z-10 min-w-[190px] rounded-xl p-5 shadow-card">
              <ul className="flex list-none flex-col gap-4">
                {navLinks.map((nav) => (
                  <li key={nav.id} className={`${active === nav.title ? "text-white" : "text-secondary"} cursor-pointer text-sm font-medium hover:text-white`} onClick={() => handleNav(nav.title)}>
                    <a href={`#${nav.id}`}>{nav.title}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
