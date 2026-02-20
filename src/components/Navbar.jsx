import { useState } from 'react';
import { FaHome, FaUser, FaBriefcase, FaEnvelope, FaBlog, FaTimes, FaBars, FaCog } from 'react-icons/fa';

const Navbar = ({ activeSection, navigateToSection, onSettingsClick, settingsActivated }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);

    const handleSettingsClick = () => {
        setIsSettingsOpen(!isSettingsOpen);
        if (onSettingsClick) {
            onSettingsClick();
        }
    };

    const menuItems = [
        { id: 'home', label: 'HOME', icon: FaHome },
        { id: 'about', label: 'ABOUT', icon: FaUser },
        { id: 'portfolio', label: 'PORTFOLIO', icon: FaBriefcase },
        { id: 'contact', label: 'CONTACT', icon: FaEnvelope },
        { id: 'blog', label: 'BLOG', icon: FaBlog },
    ];

    const handleMenuItemClick = (id) => {
        navigateToSection(id);
        setIsMenuOpen(false);
    };

    return (
        <>
            {/* Hamburger Menu Button (Visible when menu is closed) */}
            <button
                onClick={() => setIsMenuOpen(true)}
                className={`fixed top-8 right-8 z-50 w-12 h-12 bg-[#2d2d2d] flex items-center justify-center rounded transition-all duration-300 hover:bg-[#3a3a3a] cursor-pointer shadow-lg ${isMenuOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
                aria-label="Open menu"
            >
                <FaBars className="text-white text-xl" />
            </button>

            {/* Menu Container */}
            <nav
                className={`fixed top-5 right-5 z-50 bg-[#333333] w-52 shadow-2xl rounded-sm transition-all duration-300 transform origin-top-right ${isMenuOpen ? 'scale-100 opacity-100' : 'scale-90 opacity-0 pointer-events-none'
                    }`}
            >
                {/* Close Button */}
                <div className="flex justify-end p-3">
                    <button
                        onClick={() => setIsMenuOpen(false)}
                        className="text-white hover:text-[#D4AF37] transition-colors cursor-pointer"
                        aria-label="Close menu"
                    >
                        <FaTimes className="text-xl" />
                    </button>
                </div>

                {/* Menu Items */}
                <ul className="flex flex-col pb-4 px-2">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeSection === item.id;
                        return (
                            <li key={item.id} className="mb-1">
                                <button
                                    onClick={() => handleMenuItemClick(item.id)}
                                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold tracking-wider transition-all duration-300 cursor-pointer rounded overflow-hidden relative group
                                    ${isActive ? 'text-[#D4AF37]' : 'text-white hover:text-[#D4AF37]'}`}
                                >
                                    {/* Active Indicator on Left */}
                                    {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#D4AF37]" />}

                                    <Icon className={`text-lg ${isActive ? 'text-[#D4AF37]' : 'text-white group-hover:text-[#D4AF37]'}`} />
                                    <span>{item.label}</span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Overlay */}
            {isMenuOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
                    onClick={() => setIsMenuOpen(false)}
                />
            )}

            {/* Click Me Image - Only visible on desktop */}
            <div className="hidden md:block fixed top-1/2 -translate-y-1/2 right-5 z-30 pointer-events-none" style={{ marginTop: '-80px' }}>
                <img 
                    src="/images/click.png" 
                    alt="Click here" 
                    className="w-16 h-16"
                    style={{ filter: 'brightness(0) invert(1)' }}
                />
            </div>

            {/* Settings Button */}
            <button
                onClick={handleSettingsClick}
                className="hidden md:flex fixed top-1/2 -translate-y-1/2 right-5 z-30 w-12 h-12 bg-[#D4AF37] items-center justify-center rounded-full transition-all duration-300 hover:bg-[#B8941F] cursor-pointer shadow-lg"
                aria-label="Settings"
            >
                <FaCog className="text-white text-xl animate-spin" style={{ animationDuration: '3s' }} />
            </button>
        </>
    );
};

export default Navbar;
