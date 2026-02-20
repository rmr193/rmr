import { useState } from 'react';
import { FaSearchPlus, FaLink, FaTimes, FaHome } from 'react-icons/fa';

const Portfolio = ({ navigateToSection }) => {
    const [selectedImage, setSelectedImage] = useState(null);

    const portfolioItems = [
        { id: 1, image: '/images/portfolio1.png', title: 'Nature Project', category: 'Photography' },
        { id: 2, image: '/images/portfolio2.png', title: 'Globe Design', category: 'Product' },
        { id: 3, image: '/images/portfolio3.png', title: 'Creative Arts', category: 'Design' },
        { id: 4, image: '/images/portfolio4.png', title: 'Fashion Shoot', category: 'Photography' },
        { id: 5, image: '/images/portfolio5.png', title: 'Creative Layout', category: 'Design' },
        { id: 6, image: '/images/portfolio1.png', title: 'Autumn Vibes', category: 'Photography' },
    ];

    const openLightbox = (image) => {
        setSelectedImage(image);
    };

    const closeLightbox = () => {
        setSelectedImage(null);
    };

    return (
        <section id="portfolio" className="h-screen w-full flex flex-col justify-center px-4 md:px-20 overflow-hidden py-12 md:py-0">
            {/* Section Title */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4 md:mb-8 flex-shrink-0">
                <span className="font-serif text-white">My </span>
                <span className="font-serif italic text-[#D4AF37]">Portfolio</span>
            </h2>

            {/* Portfolio Grid */}
            <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4 mb-4 md:mb-6 flex-shrink-0">
                {portfolioItems.map((item) => (
                    <div
                        key={item.id}
                        className="relative group overflow-hidden rounded-lg aspect-square"
                    >
                        <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center">
                            <h3 className="text-white text-xs sm:text-sm md:text-lg font-semibold mb-0.5 md:mb-1 text-center px-2">{item.title}</h3>
                            <p className="text-gray-400 text-xs md:text-sm mb-2 md:mb-3">{item.category}</p>
                            <div className="flex gap-2 md:gap-3">
                                <button
                                    onClick={() => openLightbox(item.image)}
                                    className="w-7 h-7 md:w-10 md:h-10 rounded-full bg-[#D4AF37] flex items-center justify-center text-white hover:bg-[#B8941F] transition-colors duration-300 cursor-pointer"
                                >
                                    <FaSearchPlus className="text-xs md:text-sm" />
                                </button>
                                <a
                                    href="#"
                                    className="w-7 h-7 md:w-10 md:h-10 rounded-full bg-[#D4AF37] flex items-center justify-center text-white hover:bg-[#B8941F] transition-colors duration-300"
                                >
                                    <FaLink className="text-xs md:text-sm" />
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Back Button */}
            <div className="text-center flex-shrink-0">
                <button
                    onClick={() => navigateToSection('home')}
                    className="px-4 md:px-6 py-2 border border-gray-600 text-gray-400 text-xs md:text-sm font-semibold tracking-wider md:tracking-widest uppercase transition-all duration-300 hover:border-[#D4AF37] hover:text-[#D4AF37] cursor-pointer inline-flex items-center gap-2"
                >
                    <FaHome /> BACK HOME
                </button>
            </div>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
                    onClick={closeLightbox}
                >
                    <button
                        onClick={closeLightbox}
                        className="absolute top-4 md:top-6 right-4 md:right-6 text-white text-xl md:text-2xl hover:text-[#D4AF37] transition-colors duration-300 cursor-pointer"
                    >
                        <FaTimes />
                    </button>
                    <img
                        src={selectedImage}
                        alt="Selected work"
                        className="max-w-full max-h-[80vh] object-contain rounded-lg"
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}
        </section>
    );
};

export default Portfolio;
