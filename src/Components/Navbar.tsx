import { useEffect, useState } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-500 ${scrolled ? 'bg-[#e7c7a1] shadow-2xl' : 'bg-transparent shadow-none'}`}>
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center cursor-pointer">
            <img src="/logo.png" alt="SkinScan Logo" className="h-12 w-12 object-contain" />
            <span className={`ml-3 text-4xl font-bold ${scrolled ? 'text-[#a67c52]' : 'text-[#a67c52]'}`}>SkinScan</span>
          </div>
          {/* Menu */}
          <div className="flex items-center space-x-4">
            {['Home', 'Features', 'About', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`px-4 py-2 font-medium text-lg rounded-lg hover:bg-[#f8e4d9] text-[#a67c52]`}
              >
                {item}
              </a>
            ))}
            {/* CTA Button */}            <button className={`ml-4 px-6 py-3 font-semibold text-lg rounded-full bg-[#a67c52] text-white transition-all duration-300 hover:bg-[#8b6a47] hover:shadow-lg hover:scale-105`}>
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;