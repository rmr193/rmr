import { FaCalendarAlt, FaUser, FaArrowRight, FaHome } from 'react-icons/fa';

const Blog = ({ navigateToSection }) => {
    const blogPosts = [
        {
            id: 1,
            title: 'The Future of Web Design Trends',
            excerpt: 'Exploring the latest trends in web design and what to expect in the coming years.',
            date: 'Jan 15, 2026',
            author: 'Rajesh',
            image: '/images/portfolio1.png',
        },
        {
            id: 2,
            title: 'Building Responsive Websites',
            excerpt: 'A comprehensive guide to creating websites that look great on all devices.',
            date: 'Jan 10, 2026',
            author: 'Rajesh',
            image: '/images/portfolio2.png',
        },
        {
            id: 3,
            title: 'UI/UX Best Practices',
            excerpt: 'Learn the essential principles of user interface and user experience design.',
            date: 'Jan 5, 2026',
            author: 'Rajesh',
            image: '/images/portfolio3.png',
        },
    ];

    const handleReadMore = (postId) => {
        alert(`Opening blog post ${postId}. In a real application, this would navigate to the full article.`);
    };

    return (
        <section id="blog" className="h-screen w-full flex flex-col justify-center px-4 md:px-20 overflow-y-auto md:overflow-hidden bg-[#252525] py-12 md:py-0">
            {/* Section Title */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-6 md:mb-10 flex-shrink-0">
                <span className="font-serif text-white">Latest </span>
                <span className="font-serif italic text-[#D4AF37]">Blog</span>
            </h2>

            {/* Blog Grid */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8 flex-shrink-0">
                {blogPosts.map((post) => (
                    <article
                        key={post.id}
                        className="bg-[#2d2d2d] rounded-lg overflow-hidden group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                    >
                        {/* Image */}
                        <div className="relative overflow-hidden h-28 md:h-36">
                            <img
                                src={post.image}
                                alt={post.title}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        </div>

                        {/* Content */}
                        <div className="p-3 md:p-4">
                            {/* Meta */}
                            <div className="flex items-center gap-3 md:gap-4 text-gray-500 text-xs mb-1.5 md:mb-2">
                                <span className="flex items-center gap-1">
                                    <FaCalendarAlt className="text-[#D4AF37]" />
                                    {post.date}
                                </span>
                                <span className="flex items-center gap-1">
                                    <FaUser className="text-[#D4AF37]" />
                                    {post.author}
                                </span>
                            </div>

                            {/* Title */}
                            <h3 className="text-sm font-semibold text-white mb-1.5 md:mb-2 group-hover:text-[#D4AF37] transition-colors duration-300 line-clamp-2">
                                {post.title}
                            </h3>

                            {/* Excerpt - hidden on mobile for compact view */}
                            <p className="hidden sm:block text-gray-400 text-xs font-mono leading-relaxed mb-2 md:mb-3 line-clamp-2">
                                {post.excerpt}
                            </p>

                            {/* Read More Button */}
                            <button
                                onClick={() => handleReadMore(post.id)}
                                className="flex items-center gap-2 text-[#D4AF37] text-xs font-semibold hover:gap-3 transition-all duration-300 cursor-pointer"
                            >
                                READ MORE
                                <FaArrowRight />
                            </button>
                        </div>
                    </article>
                ))}
            </div>

            {/* Back Button */}
            <div className="text-center flex-shrink-0">
                <button
                    onClick={() => navigateToSection('home')}
                    className="px-4 md:px-6 py-2 border border-gray-600 text-gray-400 text-xs font-semibold tracking-wider md:tracking-widest uppercase transition-all duration-300 hover:border-[#D4AF37] hover:text-[#D4AF37] cursor-pointer inline-flex items-center gap-2"
                >
                    <FaHome /> BACK HOME
                </button>
            </div>
        </section>
    );
};

export default Blog;
