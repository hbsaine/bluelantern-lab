import React from 'react';

export default function Navigation() {
  const navItems = [
    { label: 'Work', href: '#projects' },
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' }
  ];

  const handleScroll = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="sticky top-0 w-full z-50 bg-bg/85 backdrop-blur-[12px] border-b border-border py-5 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Left Side Wordmark */}
        <a 
          href="#"
          className="font-body text-[13px] tracking-[0.18em] font-semibold text-text uppercase transition-opacity duration-300 hover:opacity-80"
          data-cursor-magnetic
        >
          Bluelantern Lab
        </a>

        {/* Right Side Navigation Links */}
        <div className="flex items-center gap-6 md:gap-10">
          {navItems.map((item, i) => (
            <a
              key={i}
              href={item.href}
              onClick={(e) => handleScroll(e, item.href)}
              className="font-body text-[11px] md:text-[12px] tracking-[0.15em] font-semibold text-text uppercase underline-hover"
              data-cursor-magnetic
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
