import { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaTwitter, FaLinkedinIn, FaBehance, FaHome } from 'react-icons/fa';

const Contact = ({ navigateToSection }) => {
    const [formData, setFormData] = useState({
        name: '',
        subject: '',
        email: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState('');

    const contactInfo = [
        { icon: FaPhone, value: '+880 1870793150', label: 'Phone', link: 'https://wa.me/8801870793150' },
        { icon: FaEnvelope, value: 'rajeshmozumder334@gmail.com', label: 'Email', link: 'https://mail.google.com/mail/?view=cm&to=rajeshmozumder334@gmail.com' },
        { icon: FaMapMarkerAlt, value: 'Noakhali, Bangladesh', label: 'Location', link: null },
    ];

    const socialLinks = [
        { icon: FaFacebookF, href: '#', label: 'Facebook' },
        { icon: FaTwitter, href: '#', label: 'Twitter' },
        { icon: FaLinkedinIn, href: '#', label: 'LinkedIn' },
        { icon: FaBehance, href: '#', label: 'Behance' },
    ];

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitMessage('Thank you for your message! I will get back to you soon.');
            setFormData({ name: '', subject: '', email: '', message: '' });
            setTimeout(() => setSubmitMessage(''), 5000);
        }, 1500);
    };

    return (
        <section id="contact" className="h-screen w-full flex flex-col justify-center px-4 md:px-20 overflow-y-auto md:overflow-hidden py-12 md:py-0">
            {/* Section Title */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-6 md:mb-8 flex-shrink-0">
                <span className="font-serif text-white">Get </span>
                <span className="font-serif italic text-[#D4AF37]">In Touch</span>
            </h2>

            {/* Contact Cards */}
            <div className="max-w-5xl mx-auto grid grid-cols-3 gap-2 md:gap-4 mb-6 md:mb-8 flex-shrink-0">
                {contactInfo.map((info, index) => {
                    const Icon = info.icon;
                    const CardContent = (
                        <>
                            <div className="absolute -top-3 md:-top-4 left-1/2 transform -translate-x-1/2 w-7 h-7 md:w-10 md:h-10 rounded-full bg-[#D4AF37] flex items-center justify-center">
                                <Icon className="text-white text-xs md:text-lg" />
                            </div>
                            <p className="mt-3 md:mt-4 font-mono text-gray-300 text-xs md:text-sm truncate">{info.value}</p>
                        </>
                    );

                    return info.link ? (
                        <a
                            key={index}
                            href={info.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative bg-[#2d2d2d] py-5 md:py-6 px-2 md:px-4 text-center rounded-lg group hover:bg-[#3a3a3a] transition-colors duration-300 cursor-pointer block"
                        >
                            {CardContent}
                        </a>
                    ) : (
                        <div
                            key={index}
                            className="relative bg-[#2d2d2d] py-5 md:py-6 px-2 md:px-4 text-center rounded-lg group hover:bg-[#3a3a3a] transition-colors duration-300"
                        >
                            {CardContent}
                        </div>
                    );
                })}
            </div>

            {/* Contact Form Section */}
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 flex-shrink-0">
                {/* Left Side - Info */}
                <div className="md:col-span-1 text-center md:text-left">
                    <h3 className="text-lg md:text-xl font-bold text-white mb-2 md:mb-3">Send Me An Email</h3>
                    <p className="text-gray-400 font-mono text-xs leading-relaxed mb-3 md:mb-4">
                        Feel free to get in touch with me. I am always open to discussing new projects or creative ideas.
                    </p>

                    <h4 className="text-sm font-semibold text-white mb-2 md:mb-3">Follow Me</h4>
                    <div className="flex gap-2 justify-center md:justify-start">
                        {socialLinks.map((social, index) => {
                            const Icon = social.icon;
                            return (
                                <a
                                    key={index}
                                    href={social.href}
                                    className="w-8 h-8 rounded bg-[#2d2d2d] flex items-center justify-center text-white hover:bg-[#D4AF37] transition-colors duration-300"
                                    aria-label={social.label}
                                >
                                    <Icon className="text-sm" />
                                </a>
                            );
                        })}
                    </div>
                </div>

                {/* Right Side - Form */}
                <form onSubmit={handleSubmit} className="md:col-span-2 space-y-2 md:space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-3">
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="YOUR NAME"
                            required
                            className="w-full px-3 md:px-4 py-2 bg-[#2d2d2d] text-white placeholder-gray-500 text-xs tracking-wider focus:outline-none focus:ring-2 focus:ring-[#D4AF37] transition-all duration-300 rounded"
                        />
                        <input
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            placeholder="SUBJECT"
                            required
                            className="w-full px-3 md:px-4 py-2 bg-[#2d2d2d] text-white placeholder-gray-500 text-xs tracking-wider focus:outline-none focus:ring-2 focus:ring-[#D4AF37] transition-all duration-300 rounded"
                        />
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="YOUR EMAIL"
                            required
                            className="w-full px-3 md:px-4 py-2 bg-[#2d2d2d] text-white placeholder-gray-500 text-xs tracking-wider focus:outline-none focus:ring-2 focus:ring-[#D4AF37] transition-all duration-300 rounded"
                        />
                    </div>
                    <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="YOUR MESSAGE"
                        required
                        rows="3"
                        className="w-full px-3 md:px-4 py-2 bg-[#2d2d2d] text-white placeholder-gray-500 text-xs tracking-wider focus:outline-none focus:ring-2 focus:ring-[#D4AF37] transition-all duration-300 resize-none rounded"
                    />

                    {submitMessage && (
                        <p className="text-[#D4AF37] text-xs font-medium">{submitMessage}</p>
                    )}

                    <div className="flex gap-3 md:gap-4 flex-wrap justify-center md:justify-start">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-4 md:px-6 py-2 bg-[#D4AF37] text-white text-xs font-semibold tracking-wider md:tracking-widest uppercase transition-all duration-300 hover:bg-[#B8941F] transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                        >
                            {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
                        </button>
                        <button
                            type="button"
                            onClick={() => navigateToSection('home')}
                            className="px-4 md:px-6 py-2 border border-gray-600 text-gray-400 text-xs font-semibold tracking-wider md:tracking-widest uppercase transition-all duration-300 hover:border-[#D4AF37] hover:text-[#D4AF37] cursor-pointer flex items-center gap-2"
                        >
                            <FaHome /> BACK HOME
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default Contact;
