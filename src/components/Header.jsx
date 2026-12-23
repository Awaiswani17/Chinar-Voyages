import React, { useState, useEffect } from 'react';
import { Search, Menu, X, Briefcase } from 'lucide-react';
import BrandLogo from './BrandLogo';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'destinations', label: 'Destinations' },
  { id: 'packages', label: 'Packages' },
  { id: 'about', label: 'About' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
];

export default function Header({
  activeSection,
  onNavigate,
  onOpenSearch,
  onOpenBookings,
  bookingsCount,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-canvas/95 backdrop-blur-md border-b border-hairline/90 py-3 shadow-[0_6px_24px_-18px_rgba(17,17,16,0.22)]'
          : 'bg-gradient-to-b from-canvas/85 via-canvas/45 to-transparent py-5'
      }`}
    >
      <div className="container-editorial flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/30 rounded-lg"
          aria-label="Chinar Voyages home"
        >
          <BrandLogo />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className={`relative py-1 text-[13.5px] font-medium transition-colors ${
                  isActive ? 'text-ink font-semibold' : 'text-ink/70 hover:text-ink'
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-ink transition-transform duration-200 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenBookings}
            className="relative hidden sm:inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white/80 backdrop-blur-sm px-3.5 py-2 text-xs font-semibold text-ink transition hover:border-ink/40 hover:bg-white"
            aria-label="View my bookings"
          >
            <Briefcase className="h-3.5 w-3.5" />
            <span>My Trips</span>
            {bookingsCount > 0 && (
              <span className="ml-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-ink px-1 text-[10px] font-bold text-white">
                {bookingsCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-ink/5"
            aria-label="Search destinations, packages and guides"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.9} />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-ink/5 lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden animate-slide-down border-t border-hairline bg-canvas/95 backdrop-blur-md shadow-lift mt-3">
          <div className="container-editorial py-5 flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                    isActive
                      ? 'bg-sand text-ink font-semibold'
                      : 'text-body hover:bg-sand/60 hover:text-ink'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-ink" />}
                </button>
              );
            })}
            <div className="mt-3 pt-3 border-t border-hairline flex items-center gap-3 px-1">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBookings();
                }}
                className="btn-secondary flex-1 py-2.5 text-xs"
              >
                <Briefcase className="h-3.5 w-3.5" />
                My Trips {bookingsCount > 0 ? `(${bookingsCount})` : ''}
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('packages')}
                className="btn-primary flex-1 py-2.5 text-xs"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
