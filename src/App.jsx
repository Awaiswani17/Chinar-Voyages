import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import DestinationsSection from './components/DestinationsSection';
import PackagesSection from './components/PackagesSection';
import OfferBanner from './components/OfferBanner';
import AboutTestimonials from './components/AboutTestimonials';
import BlogSection from './components/BlogSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import DestinationModal from './components/DestinationModal';
import PackageModal from './components/PackageModal';
import BookingModal from './components/BookingModal';
import MyBookingsDrawer from './components/MyBookingsDrawer';
import BlogModal from './components/BlogModal';
import SearchModal from './components/SearchModal';
import LegalModal from './components/LegalModal';
import Toast from './components/Toast';
import { BRAND, PACKAGES } from './data/travelData';
import { getTomorrowISO } from './utils/format';

const STORAGE_KEY = 'chinar_voyages_bookings_v1';
const SECTION_IDS = ['home', 'destinations', 'packages', 'about', 'blog', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [searchState, setSearchState] = useState({
    destination: 'all',
    checkIn: getTomorrowISO(21),
    adults: 2,
    children: 0,
  });
  const [appliedSearchFilter, setAppliedSearchFilter] = useState('all');

  const [selectedDestination, setSelectedDestination] = useState(null);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [bookingContext, setBookingContext] = useState(null); // { pkg, promo }
  const [selectedPost, setSelectedPost] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bookingsOpen, setBookingsOpen] = useState(false);
  const [legalType, setLegalType] = useState(null);
  const [codeCopied, setCodeCopied] = useState(false);
  const [toast, setToast] = useState(null);

  const [bookings, setBookings] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3800);
    return () => clearTimeout(t);
  }, [toast]);

  // Active nav highlight via scroll position
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleHeroSearchSubmit = () => {
    setAppliedSearchFilter(searchState.destination);
    scrollToSection('packages');
    if (searchState.destination !== 'all') {
      showToast('Filtered tour packages matching your trip search.');
    }
  };

  const handleBookPackage = (pkg, promo = '') => {
    setSelectedDestination(null);
    setSelectedPackage(null);
    setBookingContext({ pkg: pkg || PACKAGES[0], promo });
  };

  const handleCopyPromo = () => {
    navigator.clipboard?.writeText(BRAND.promoCode).catch(() => {});
    setCodeCopied(true);
    showToast(`Promo code ${BRAND.promoCode} copied — 25% off at checkout!`);
    setTimeout(() => setCodeCopied(false), 2500);
  };

  const handleConfirmBooking = (reservation) => {
    setBookings((prev) => [reservation, ...prev]);
    showToast(`Reserved ${reservation.packageTitle} (Ref: ${reservation.ref})`);
  };

  const handleCancelBooking = (ref) => {
    setBookings((prev) => prev.filter((b) => b.ref !== ref));
    showToast(`Reservation ${ref} cancelled.`);
  };

  const handleExploreRegionFromBlog = (region) => {
    setSelectedPost(null);
    setAppliedSearchFilter(region);
    scrollToSection('packages');
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenBookings={() => setBookingsOpen(true)}
        bookingsCount={bookings.length}
      />

      <main>
        <Hero
          searchState={searchState}
          onSearchChange={setSearchState}
          onSearchSubmit={handleHeroSearchSubmit}
          onPlanTrip={() => scrollToSection('packages')}
        />

        <TrustStrip />

        <DestinationsSection
          onSelectDestination={(dest) => setSelectedDestination(dest)}
        />

        <PackagesSection
          activeSearchFilter={appliedSearchFilter}
          onClearSearchFilter={() => {
            setAppliedSearchFilter('all');
            setSearchState((prev) => ({ ...prev, destination: 'all' }));
          }}
          onViewPackage={(pkg) => setSelectedPackage(pkg)}
          onBookPackage={(pkg) => handleBookPackage(pkg)}
        />

        <OfferBanner
          onBookOffer={() => handleBookPackage(PACKAGES[0], BRAND.promoCode)}
          onCopyCode={handleCopyPromo}
          codeCopied={codeCopied}
        />

        <AboutTestimonials onPlanTrip={() => scrollToSection('contact')} />

        <BlogSection onSelectPost={(post) => setSelectedPost(post)} />

        <ContactSection onNotify={showToast} />
      </main>

      <Footer
        onNavigate={scrollToSection}
        onOpenLegal={(type) => setLegalType(type)}
      />

      {/* Interactive Modals & Drawers */}
      {selectedDestination && (
        <DestinationModal
          destination={selectedDestination}
          onClose={() => setSelectedDestination(null)}
          onViewPackage={(pkg) => {
            setSelectedDestination(null);
            setSelectedPackage(pkg);
          }}
          onBookPackage={(pkg) => handleBookPackage(pkg)}
        />
      )}

      {selectedPackage && (
        <PackageModal
          pkg={selectedPackage}
          onClose={() => setSelectedPackage(null)}
          onBook={(pkg) => handleBookPackage(pkg)}
        />
      )}

      {bookingContext && (
        <BookingModal
          initialPackage={bookingContext.pkg}
          initialSearch={searchState}
          initialPromo={bookingContext.promo}
          onClose={() => setBookingContext(null)}
          onConfirmBooking={handleConfirmBooking}
          onOpenMyBookings={() => setBookingsOpen(true)}
        />
      )}

      {bookingsOpen && (
        <MyBookingsDrawer
          bookings={bookings}
          onClose={() => setBookingsOpen(false)}
          onCancelBooking={handleCancelBooking}
          onExplorePackages={() => scrollToSection('packages')}
        />
      )}

      {selectedPost && (
        <BlogModal
          post={selectedPost}
          onClose={() => setSelectedPost(null)}
          onExploreRegion={handleExploreRegionFromBlog}
        />
      )}

      {searchOpen && (
        <SearchModal
          onClose={() => setSearchOpen(false)}
          onSelectDestination={(dest) => {
            setSearchOpen(false);
            setSelectedDestination(dest);
          }}
          onViewPackage={(pkg) => {
            setSearchOpen(false);
            setSelectedPackage(pkg);
          }}
          onSelectPost={(post) => {
            setSearchOpen(false);
            setSelectedPost(post);
          }}
        />
      )}

      {legalType && (
        <LegalModal type={legalType} onClose={() => setLegalType(null)} />
      )}

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
