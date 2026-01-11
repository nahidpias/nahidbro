
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import PoemListing from './pages/PoemListing';
import PoemDetail from './pages/PoemDetail';
import About from './pages/About';
import Archive from './pages/Archive';
import { POET_INFO } from './constants';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'প্রচ্ছদ', path: '/' },
    { name: 'কবিতাসমূহ', path: '/poems' },
    { name: 'আর্কাইভ', path: '/archive' },
    { name: 'কবির কথা', path: '/about' },
  ];

  useEffect(() => setIsOpen(false), [location]);

  return (
    <nav className="sticky top-0 z-50 bg-poetic-paper/90 backdrop-blur-md border-b border-poetic-clay/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="text-xl md:text-2xl font-serif text-poetic-ink tracking-tighter font-bold">
          নাহিদ আল আসাদ <span className="text-poetic-clay">পিয়াস</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <Link 
              key={link.path}
              to={link.path}
              className={`text-sm font-bold tracking-wide transition-colors ${location.pathname === link.path ? 'text-poetic-clay' : 'text-poetic-stone hover:text-poetic-ink'}`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-poetic-ink font-bold text-sm uppercase tracking-widest border border-poetic-clay/20 rounded-sm"
        >
          {isOpen ? 'বন্ধ' : 'মেনু'}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 top-20 z-40 bg-poetic-paper transition-all duration-300 md:hidden ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="flex flex-col p-8 gap-6 h-full border-t border-poetic-clay/5">
          {navLinks.map(link => (
            <Link 
              key={link.path}
              to={link.path}
              className={`text-2xl font-serif font-bold ${location.pathname === link.path ? 'text-poetic-clay pl-4 border-l-4 border-poetic-clay' : 'text-poetic-ink'}`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-poetic-ink text-poetic-paper/60 py-16 px-6">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
      <div className="space-y-6">
        <h3 className="text-3xl font-serif text-poetic-paper font-bold">নাহিদ আল আসাদ পিয়াস</h3>
        <p className="text-sm font-medium leading-relaxed">শব্দের মালা গেঁথে জীবনের গল্প বলা এক কবি। প্রতিটি কবিতা একটি নতুন পৃথিবী। তাঁর প্রতিটি পঙ্ক্তি যেন এক একটি জীবন দর্শনের প্রতিচ্ছবি।</p>
      </div>
      <div>
        <h4 className="text-poetic-gold mb-6 uppercase tracking-[0.3em] text-xs font-bold">লিংকসমূহ</h4>
        <ul className="space-y-3 text-sm font-bold">
          <li><Link to="/poems" className="hover:text-white transition-colors">সব কবিতা</Link></li>
          <li><Link to="/about" className="hover:text-white transition-colors">পরিচিতি</Link></li>
          <li><Link to="/archive" className="hover:text-white transition-colors">মহাফেজখানা</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="text-poetic-gold mb-6 uppercase tracking-[0.3em] text-xs font-bold">কপিরাইট সতর্কবাণী</h4>
        <p className="text-[11px] leading-loose font-medium bg-white/5 p-4 border border-white/10 rounded-sm">
          এই ওয়েবসাইটের সকল কন্টেন্ট (লেখা ও ছবি) কপিরাইট আইন দ্বারা সুরক্ষিত। অনুমতি ব্যতীত বাণিজ্যিক ব্যবহার কঠোরভাবে নিষিদ্ধ। সোশ্যাল মিডিয়ায় শেয়ারের সময় উপযুক্ত ক্রেডিট প্রদান করুন।
        </p>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 text-center text-[10px] tracking-[0.2em] uppercase font-bold">
      &copy; {new Date().getFullYear()} {POET_INFO.name}. All rights reserved. | ডিজাইন ও ডেভেলপ: কবির ডিজিটাল টিম
    </div>
  </footer>
);

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Routes>
          <Route path="/poems/:slug" element={<PoemDetail />} />
          <Route path="*" element={
            <>
              <Navbar />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/poems" element={<PoemListing />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/archive" element={<Archive />} />
                </Routes>
              </main>
              <Footer />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
