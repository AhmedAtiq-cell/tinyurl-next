"use client";

import { useEffect, useRef, useState } from "react";

const MENUS = {
  features: {
    title: "Features",
    items: [
      {
        icon: "fa-pen",
        title: "Link Editor",
        text: "Keep all your links dynamic, and extend their value in the long run",
        href: "https://tinyurl.com/app/features/custom-links",
      },
      {
        icon: "fa-link",
        title: "Branded Links",
        text: "Turn heads and hold attention with fully custom short links",
        href: "https://tinyurl.com/app/features/branded-links",
      },
      {
        icon: "fa-qrcode",
        title: "QR Code Generator",
        text: "Elevate your customer's experiences with dynamic, scannable codes",
        href: "https://tinyurl.com/app/features/qr-code-generator",
      },
      {
        icon: "fa-list-check",
        title: "Link Management",
        text: "Organize as many links as you need with our powerful, intuitive platform",
        href: "https://tinyurl.com/app/features/link-management",
      },
      {
        icon: "fa-crosshairs",
        title: "Short URL Tracking",
        text: "Measure the success of your efforts and make smarter, data-driven choices",
        href: "https://tinyurl.com/app/features/link-analytics",
      },
      {
        icon: "fa-code",
        title: "Short URL API",
        text: "Build powerful apps and automations with our link shortening API",
        href: "https://tinyurl.com/app/features/url-shortener-api",
      },
    ],
  },
  resources: {
    title: "Resources",
    items: [
      {
        icon: "fa-file-lines",
        title: "Blog",
        text: "Read the latest tips and tricks from the top experts in link shortening",
        href: "https://tinyurl.com/app/blog",
      },
      {
        icon: "fa-file-code",
        title: "For Developers",
        text: "Power your apps and software with automated, fully custom URL shortening",
        href: "https://tinyurl.com/app/dev",
      },
      {
        icon: "fa-circle-check",
        title: "Our Proven Process",
        text: "Learn how our customers go from zero to hero with our link management tools",
        href: "https://tinyurl.com/app/proven-process",
      },
      {
        icon: "fa-id-card",
        title: "About Us",
        text: "Learn about TinyURL's journey as the first link shortener",
        href: "https://tinyurl.com/app/about-us",
      },
    ],
  },
};

export default function Navbar() {
  const [active, setActive] = useState(null); // "features" | "resources" | null
  const closeTimer = useRef(null);

  function openMenu(key) {
    clearTimeout(closeTimer.current);
    setActive(key);
  }

  // small delay so the popup doesn't flicker when the mouse moves from link to menu
  function scheduleClose() {
    closeTimer.current = setTimeout(() => setActive(null), 150);
  }

  // close when clicking anywhere outside the triggers and popups
  useEffect(() => {
    function onDocumentClick(event) {
      if (!event.target.closest("[data-menu-trigger], .features-menu")) {
        setActive(null);
      }
    }
    document.addEventListener("click", onDocumentClick);
    return () => {
      document.removeEventListener("click", onDocumentClick);
      clearTimeout(closeTimer.current);
    };
  }, []);

  function trigger(key, className, label) {
    return (
      <a
        href="#"
        className={className}
        data-menu-trigger
        onMouseEnter={() => openMenu(key)}
        onMouseLeave={scheduleClose}
        onClick={(event) => {
          event.preventDefault();
          openMenu(key);
        }}
      >
        {label}
      </a>
    );
  }

  return (
    <header>
      <div className="navbar">
        <h1 className="logo">TINYURL</h1>
        <a href="https://tinyurl.com/app/pricing" className="plans">Plans</a>
        {trigger("features", "features", "Features")}
        <a href="https://tinyurl.com/app/branded-domains" className="domains">Domains</a>
        {trigger("resources", "resources", "Resources")}
        <a href="https://tinyurl.com/app/login" className="login">Log In</a>
        <a href="https://tinyurl.com/app/register" className="signup">Sign Up</a>
      </div>

      {Object.entries(MENUS).map(([key, menu]) => (
        <div
          key={key}
          className={`features-menu${active === key ? " open" : ""}`}
          onMouseEnter={() => openMenu(key)}
          onMouseLeave={scheduleClose}
        >
          <h2 className="features-menu-title">{menu.title}</h2>
          <div className="features-menu-grid">
            {menu.items.map((item) => (
              <a key={item.title} href={item.href} className="features-menu-item">
                <i className={`fa-solid ${item.icon}`}></i>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      ))}
    </header>
  );
}
