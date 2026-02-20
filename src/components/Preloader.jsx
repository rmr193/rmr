import { useEffect, useState } from 'react';

const Preloader = ({ onComplete }) => {
    const [showR, setShowR] = useState(false);

    useEffect(() => {
        // Start RMR animation immediately
        setShowR(true);

        // Complete preloader after 3 seconds
        const completeTimer = setTimeout(() => {
            onComplete();
        }, 3000);

        return () => {
            clearTimeout(completeTimer);
        };
    }, [onComplete]);

    return (
        <div className="fixed inset-0 z-[9999] bg-[#1e1e1e] flex items-center justify-center overflow-hidden">
            {/* Background animated dots */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
                <div className="absolute top-10 left-10 w-32 h-40">
                    <div className="grid grid-cols-5 gap-2">
                        {[...Array(20)].map((_, i) => (
                            <div
                                key={i}
                                className="w-2 h-2 rounded-full bg-[#D4AF37] opacity-70"
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* RMR Text - Full word appears together */}
            <div
                className={`flex items-center justify-center text-5xl md:text-7xl font-bold font-serif text-[#D4AF37] transition-all duration-1000 ease-out ${showR ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                    }`}
                style={{
                    display: 'inline-block',
                }}
            >
                RMR
            </div>

            {/* Loading dots */}
            <div className="absolute bottom-20 flex gap-2">
                {[0, 1, 2].map((i) => (
                    <div
                        key={i}
                        className="w-3 h-3 rounded-full bg-[#D4AF37]"
                        style={{
                            animation: 'pulse 1.5s infinite',
                            animationDelay: `${i * 0.2}s`,
                        }}
                    />
                ))}
            </div>
        </div>
    );
};

export default Preloader;
