import { useState, useEffect, useRef } from 'react';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaDribbble, FaInstagram } from 'react-icons/fa';

const Hero = ({ navigateToSection, settingsActivated }) => {
    const [isMobile, setIsMobile] = useState(false);
    const [displayText, setDisplayText] = useState('stuck');
    const hasAnimated = useRef(false);

    // Check if device is mobile on mount
    useEffect(() => {
        const checkMobile = () => {
            const mobile = window.innerWidth < 768; // md breakpoint in Tailwind
            setIsMobile(mobile);
            // On mobile, show 'stack' immediately since settings icon is hidden
            if (mobile) {
                setDisplayText('stack');
            }
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        // Only animate on desktop when settings icon is available
        if (settingsActivated && !hasAnimated.current && !isMobile) {
            hasAnimated.current = true;

            // Array of random characters for glitch effect
            const glitchChars = ['s', 't', 'a', 'c', 'k', 'u', '#', '@', '!', '1', '0', '%', '&'];
            let animationStep = 0;
            const totalSteps = 15;

            const glitchInterval = setInterval(() => {
                animationStep++;

                if (animationStep < totalSteps - 3) {
                    // Glitch phase - random characters (5 chars for "stack")
                    const randomText = glitchChars[Math.floor(Math.random() * glitchChars.length)] +
                        glitchChars[Math.floor(Math.random() * glitchChars.length)] +
                        glitchChars[Math.floor(Math.random() * glitchChars.length)] +
                        glitchChars[Math.floor(Math.random() * glitchChars.length)] +
                        glitchChars[Math.floor(Math.random() * glitchChars.length)];
                    setDisplayText(randomText);
                } else if (animationStep === totalSteps - 3) {
                    setDisplayText('st@ck');
                } else if (animationStep === totalSteps - 2) {
                    setDisplayText('stacK');
                } else if (animationStep === totalSteps - 1) {
                    setDisplayText('stack');
                } else {
                    setDisplayText('stack');
                    clearInterval(glitchInterval);
                }
            }, 80);

            return () => clearInterval(glitchInterval);
        }
    }, [settingsActivated, isMobile]);

    return (
        <section
            id="home"
            className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden px-4"
        >
            {/* Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Orange dotted pattern - top left */}
                <div className="absolute top-6 left-4 md:top-10 md:left-10 w-20 md:w-32 h-28 md:h-40">
                    <div className="grid grid-cols-4 md:grid-cols-5 gap-1 md:gap-2">
                        {[...Array(20)].map((_, i) => (
                            <div
                                key={i}
                                className="w-1.5 md:w-2 h-1.5 md:h-2 rounded-full bg-[#D4AF37] opacity-70"
                            />
                        ))}
                    </div>
                </div>

                {/* Floating boxes infinite animation */}
                <div className="absolute -bottom-10 left-[10%] w-12 h-12 rounded-xl bg-[#6b3a2a] opacity-0 animate-continuous-up-slow" style={{ animationDelay: '0s' }} />
                <div className="absolute -bottom-10 left-[20%] w-8 h-8 rounded-lg bg-[#5a3020] opacity-0 animate-continuous-up-fast" style={{ animationDelay: '5s' }} />
                <div className="absolute -bottom-10 left-[35%] w-16 h-16 rounded-2xl bg-[#D4AF37] opacity-0 animate-continuous-up-medium" style={{ animationDelay: '2s' }} />
                <div className="absolute -bottom-10 left-[50%] w-10 h-10 rounded-xl bg-[#4a2020] opacity-0 animate-continuous-up-slow" style={{ animationDelay: '8s' }} />
                <div className="absolute -bottom-10 left-[65%] w-14 h-14 rounded-2xl bg-[#6b3a2a] opacity-0 animate-continuous-up-fast" style={{ animationDelay: '12s' }} />
                <div className="absolute -bottom-10 left-[80%] w-12 h-12 rounded-xl bg-[#5a3020] opacity-0 animate-continuous-up-medium" style={{ animationDelay: '3s' }} />
                <div className="absolute -bottom-10 left-[90%] w-20 h-20 rounded-3xl bg-[#3a5a3a] opacity-0 animate-continuous-up-slow" style={{ animationDelay: '15s' }} />

                {/* Additional layer for continuous stream */}
                <div className="absolute -bottom-10 left-[5%] w-14 h-14 rounded-2xl bg-[#5a3020] opacity-0 animate-continuous-up-slow" style={{ animationDelay: '12s' }} />
                <div className="absolute -bottom-10 left-[15%] w-10 h-10 rounded-xl bg-[#D4AF37] opacity-0 animate-continuous-up-medium" style={{ animationDelay: '16s' }} />
                <div className="absolute -bottom-10 left-[25%] w-18 h-18 rounded-3xl bg-[#4a2020] opacity-0 animate-continuous-up-fast" style={{ animationDelay: '9s' }} />
                <div className="absolute -bottom-10 left-[40%] w-8 h-8 rounded-lg bg-[#6b3a2a] opacity-0 animate-continuous-up-slow" style={{ animationDelay: '20s' }} />
                <div className="absolute -bottom-10 left-[55%] w-12 h-12 rounded-xl bg-[#3a5a3a] opacity-0 animate-continuous-up-medium" style={{ animationDelay: '18s' }} />
                <div className="absolute -bottom-10 left-[70%] w-16 h-16 rounded-2xl bg-[#5a3020] opacity-0 animate-continuous-up-fast" style={{ animationDelay: '7s' }} />
                <div className="absolute -bottom-10 left-[85%] w-10 h-10 rounded-xl bg-[#D4AF37] opacity-0 animate-continuous-up-slow" style={{ animationDelay: '22s' }} />
                <div className="absolute -bottom-10 left-[60%] w-10 h-10 rounded-xl bg-[#6b3a2a] opacity-0 animate-continuous-up-fast" style={{ animationDelay: '14s' }} />
                <div className="absolute -bottom-10 left-[30%] w-14 h-14 rounded-2xl bg-[#4a2020] opacity-0 animate-continuous-up-medium" style={{ animationDelay: '11s' }} />


            </div>

            {/* Main Content */}
            <div className="relative z-10 text-center px-2 md:px-4">
                <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 animate-fade-in-up">
                    <span className="font-mono text-white">Hi ! I'm </span>
                    <span className="font-serif italic text-[#D4AF37]">Rajesh.</span>
                </h1>
                <p className="text-gray-400 text-sm sm:text-base md:text-lg lg:text-xl mb-6 md:mb-10 font-mono tracking-wide max-w-lg md:max-w-none mx-auto animate-fade-in-up delay-200">
                    I'm a <span className="font-mono text-[#D4AF37]">full-{displayText}</span> web developer passionate about building clean, scalable, and user-friendly applications.
                </p>
                <button
                    onClick={() => navigateToSection('about')}
                    className="px-6 md:px-8 py-2.5 md:py-3 bg-[#D4AF37] text-white text-xs md:text-sm font-semibold tracking-widest uppercase transition-all duration-300 hover:bg-[#B8941F] transform hover:scale-105 cursor-pointer animate-fade-in-up delay-500"
                >
                    MORE ABOUT ME
                </button>
            </div>

            {/* Bottom Left - Contact Info */}
            <div className="absolute bottom-4 md:bottom-10 left-4 md:left-10 text-xs md:text-sm animate-slide-in-left delay-500">
                <p className="text-gray-400 mb-0.5 md:mb-1">Let's work together</p>
                <a
                    href="https://mail.google.com/mail/?view=cm&to=rajeshmozumder334@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#D4AF37] hover:underline block mb-0.5 md:mb-1 text-xs md:text-sm"
                >
                    rajeshmozumder334@gmail.com
                </a>
                <a
                    href="https://wa.me/8801870793150"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#D4AF37] hover:underline font-mono text-xs md:text-sm cursor-pointer block"
                >
                    +880 1870793150
                </a>
            </div>

            {/* Bottom Right - Social Icons */}
            <div className="absolute bottom-4 md:bottom-10 right-4 md:right-10 flex gap-3 md:gap-4 animate-slide-in-right delay-500">
                {[FaFacebookF, FaTwitter, FaLinkedinIn, FaDribbble, FaInstagram].map((Icon, index) => (
                    <a
                        key={index}
                        href="#"
                        className="text-gray-400 hover:text-[#D4AF37] transition-colors duration-300"
                    >
                        <Icon className="text-sm md:text-lg" />
                    </a>
                ))}
            </div>
        </section>
    );
};

export default Hero;
