"use client";
import "./Menu.css";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";

import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { home } from "@/data/home";

gsap.registerPlugin(SplitText);

const Menu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMenuVisible, setIsMenuVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const menuRef = useRef(null);
  const menuOverlayRef = useRef(null);
  const hamburgerRef = useRef(null);
  const splitTextsRef = useRef([]);
  const mainLinkSplitsRef = useRef([]);
  const lastScrollY = useRef(0);

  const scrambleText = (elements, duration = 0.4) => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

    elements.forEach((char) => {
      const originalText = char.textContent;
      let iterations = 0;
      const maxIterations = Math.floor(Math.random() * 6) + 3;

      gsap.set(char, { opacity: 1 });

      const scrambleInterval = setInterval(() => {
        char.textContent = chars[Math.floor(Math.random() * chars.length)];
        iterations++;

        if (iterations >= maxIterations) {
          clearInterval(scrambleInterval);
          char.textContent = originalText;
        }
      }, 25);

      setTimeout(() => {
        clearInterval(scrambleInterval);
        char.textContent = originalText;
      }, duration * 1000);
    });
  };

  const openMenu = () => {
    setIsOpen(true);
    setIsAnimating(true);

    if (hamburgerRef.current) {
      hamburgerRef.current.classList.add("open");
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setIsAnimating(false);
      },
    });

    tl.to(menuOverlayRef.current, {
      duration: 0.75,
      scaleY: 1,
      ease: "power4.out",
    });

    const allWords = mainLinkSplitsRef.current.reduce((acc, split) => {
      return acc.concat(split.words);
    }, []);

    tl.to(
      allWords,
      {
        duration: 0.75,
        yPercent: 0,
        stagger: 0.1,
        ease: "power4.out",
      },
      "-=0.4",
    );

    const allScrambleChars = splitTextsRef.current.reduce((acc, split) => {
      return acc.concat(split.chars);
    }, []);

    tl.call(
      () => {
        scrambleText(allScrambleChars, 0.45);
      },
      null,
      "-=0.35",
    );

    const subLinks =
      menuOverlayRef.current.querySelectorAll(".menu-sub-links a");
    tl.to(
      subLinks,
      {
        duration: 0.6,
        y: 0,
        opacity: 1,
        stagger: 0.05,
        ease: "power3.out",
      },
      "-=0.5",
    );
  };

  const closeMenu = () => {
    setIsAnimating(true);

    if (hamburgerRef.current) {
      hamburgerRef.current.classList.remove("open");
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setIsOpen(false);
        setIsAnimating(false);

        const allWords = mainLinkSplitsRef.current.reduce((acc, split) => {
          return acc.concat(split.words);
        }, []);
        gsap.set(allWords, { yPercent: 120 });

        const allScrambleChars = splitTextsRef.current.reduce((acc, split) => {
          return acc.concat(split.chars);
        }, []);
        gsap.set(allScrambleChars, { opacity: 0 });

        const subLinks =
          menuOverlayRef.current.querySelectorAll(".menu-sub-links a");
        gsap.set(subLinks, { y: 50, opacity: 0 });
      },
    });

    tl.to(menuOverlayRef.current, {
      duration: 0.55,
      scaleY: 0,
      ease: "power4.inOut",
    });
  };

  const toggleMenu = () => {
    if (isAnimating) return;
    if (isOpen) closeMenu();
    else openMenu();
  };

  const handleLinkClick = () => {
    if (isOpen) closeMenu();
  };

  useEffect(() => {
    if (!menuOverlayRef.current) return;

    gsap.set(menuOverlayRef.current, {
      scaleY: 0,
      transformOrigin: "top center",
    });

    const scrambleElements = menuOverlayRef.current.querySelectorAll(
      ".menu-items-header p, .menu-social a",
    );

    splitTextsRef.current = [];

    scrambleElements.forEach((element) => {
      const split = new SplitText(element, {
        type: "chars",
      });
      splitTextsRef.current.push(split);
      gsap.set(split.chars, { opacity: 0 });
    });

    const mainLinks =
      menuOverlayRef.current.querySelectorAll(".menu-main-link h4");
    mainLinkSplitsRef.current = [];

    mainLinks.forEach((element) => {
      const split = new SplitText(element, {
        type: "words",
        mask: "words",
      });
      mainLinkSplitsRef.current.push(split);
      gsap.set(split.words, { yPercent: 120 });
    });

    const subLinks =
      menuOverlayRef.current.querySelectorAll(".menu-sub-links a");
    gsap.set(subLinks, { y: 50, opacity: 0 });
  }, []);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1000);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) {
      if (menuRef.current && !isMenuVisible) {
        menuRef.current.classList.remove("hidden");
        setIsMenuVisible(true);
      }
      return;
    }

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        if (isOpen) closeMenu();
        if (isMenuVisible) {
          menuRef.current.classList.add("hidden");
          setIsMenuVisible(false);
        }
      } else if (currentScrollY < lastScrollY.current) {
        if (!isMenuVisible) {
          menuRef.current.classList.remove("hidden");
          setIsMenuVisible(true);
        }
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen, isMenuVisible, isMobile]);

  const primary = home.nav.menu.slice(0, 3);
  const secondary = home.nav.menu.slice(3);

  return (
    <nav className="menu" ref={menuRef}>
      <div className="menu-header" onClick={toggleMenu}>
        <h4 className="menu-logo">{home.nav.mark}</h4>
        <button className="menu-toggle" aria-label="Toggle menu">
          <div className="menu-hamburger-icon" ref={hamburgerRef}>
            <span className="menu-item"></span>
            <span className="menu-item"></span>
          </div>
        </button>
      </div>

      <div className="menu-overlay" ref={menuOverlayRef}>
        <div className="menu-overlay-items">
          <div className="menu-overlay-col menu-overlay-col-sm">
            <div className="menu-items-header">
              <p>Navigate</p>
            </div>
            <div className="menu-main-links">
              {primary.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="menu-main-link"
                  onClick={handleLinkClick}
                >
                  <h4>{item.label}</h4>
                </Link>
              ))}
            </div>
          </div>
          <div className="menu-overlay-col menu-overlay-col-lg">
            <div className="menu-overlay-sub-col">
              <div className="menu-items-header">
                <p>More</p>
              </div>
              <div className="menu-sub-links">
                {secondary.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={handleLinkClick}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="menu-overlay-sub-col">
              <div className="menu-items-header">
                <p>Training</p>
              </div>
              <div className="menu-sub-links">
                <Link href="/#home-belief" onClick={handleLinkClick}>
                  The approach
                </Link>
                <Link href="/clubs" onClick={handleLinkClick}>
                  Explore clubs
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="menu-overlay-footer">
          <div className="menu-social">
            <a href="mailto:coachkhalifah@gmail.com" onClick={handleLinkClick}>
              Email
            </a>
          </div>
          <div className="menu-social">
            <Link href="/" onClick={handleLinkClick}>
              Home
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Menu;
