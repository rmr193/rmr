import { useState } from 'react';
import { FaBirthdayCake, FaPhone, FaFlag, FaMapMarkerAlt, FaCog, FaEnvelope, FaHome } from 'react-icons/fa';

const About = ({ navigateToSection }) => {
    const [resumeTab, setResumeTab] = useState('experience');
    const [currentCardIndex, setCurrentCardIndex] = useState(0);

    const details = [
        { icon: FaBirthdayCake, label: 'Birthdate', value: 'September 2003', color: 'text-[#D4AF37]' },
        { icon: FaFlag, label: 'Nationality', value: 'Bangladeshi', color: 'text-[#D4AF37]' },
        { icon: FaCog, label: 'Experience', value: '2 years', color: 'text-[#D4AF37]' },
        { icon: FaPhone, label: 'Phone', value: '+880 1870793150', color: 'text-[#D4AF37]' },
        { icon: FaMapMarkerAlt, label: 'Address', value: 'Noakhali, Bangladesh', color: 'text-[#D4AF37]' },
        { icon: FaEnvelope, label: 'Email', value: 'rajeshmozumder334@gmail.com', color: 'text-[#D4AF37]' },
    ];

    const experienceData = [
        { title: 'Web Developer', company: 'Adobe', date: '2018 - NOW', desc: 'Curabitur mollis bibendum luctus. Duis suscipit vitae dui metus sollicitudin sed suscipit.' },
        { title: 'Designer', company: 'Twitter', date: '2014 - 2018', desc: 'Curabitur mollis bibendum luctus. Duis suscipit vitae dui metus sollicitudin sed suscipit.' },
        { title: 'Consultant', company: 'Facebook', date: '2006 - 2014', desc: 'Curabitur mollis bibendum luctus. Duis suscipit vitae dui metus sollicitudin sed suscipit.' },
    ];

    const educationData = [
        { title: 'Bachelor Degree', company: 'NSTU', date: '2023 - Present', desc: 'Pursuing Bachelor of Science in Computer Science and Engineering, focused on full-stack development and modern web technologies.' },
        { title: 'HSC', company: 'Saint Joseph College', date: '2020 - 2021', desc: 'Completed Higher Secondary Certificate with a focus on Science, building a strong foundation in mathematics and analytical thinking.' },
    ];

    const skills = [
        { name: 'HTML', percent: 80 },
        { name: 'JAVSCRIPT', percent: 70 },
        { name: 'CSS', percent: 60 },
        { name: 'PHP', percent: 57 },
        { name: 'WORDPRESS', percent: 90 },
        { name: 'DRUPAL', percent: 80 },
        { name: 'JQUERY', percent: 70 },
        { name: 'REACT', percent: 50 },
    ];

    const handleDownloadCV = () => {
        alert('CV Download initiated! In a real application, this would download a PDF file.');
    };

    return (
        <section id="about" className="h-screen w-full overflow-y-auto overflow-x-hidden bg-[#1e1e1e]">
            <div className="w-full flex flex-col items-center py-20 px-6 md:px-20">
                {/* Section Title */}
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 md:mb-10 flex-shrink-0">
                    <span className="font-serif text-white">About </span>
                    <span className="font-serif italic text-[#D4AF37]">Me</span>
                </h2>

                {/* Content */}
                <div className="max-w-6xl w-full mx-auto flex flex-col md:flex-row gap-8 md:gap-12 items-center mb-20">
                    {/* Profile Image */}
                    <div className="w-full md:w-2/5 flex-shrink-0">
                        <div className="relative">
                            <img
                                src="/images/profile.png"
                                alt="Rajesh"
                                className="w-full h-auto max-w-sm mx-auto object-cover rounded-lg shadow-2xl"
                            />
                        </div>
                    </div>

                    {/* Details */}
                    <div className="w-full md:w-3/5">
                        <p className="text-gray-400 font-mono text-sm md:text-base leading-relaxed mb-6 md:mb-6 text-left">
                            I'm Rajesh Mozumder Ranti, Bangladeshi full stack developer living in Noakhali, focused on crafting clean, creative and user-friendly experiences. I build beautiful and powerful websites and web applications.
                        </p>

                        {/* Info Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-3 mb-8 md:mb-8">
                            {details.map((detail, index) => {
                                const Icon = detail.icon;
                                const isPhone = detail.label === 'Phone';
                                const isEmail = detail.label === 'Email';

                                // Create WhatsApp link for phone
                                const whatsappLink = isPhone ? `https://wa.me/${detail.value.replace(/[^0-9]/g, '')}` : null;
                                // Create Gmail link for email
                                const gmailLink = isEmail ? `https://mail.google.com/mail/?view=cm&to=${detail.value}` : null;

                                return (
                                    <div key={index} className="flex items-center gap-3">
                                        <Icon className={`${detail.color} text-lg md:text-lg flex-shrink-0`} />
                                        <span className="text-gray-400 font-mono text-sm md:text-sm truncate">
                                            {detail.label} : {' '}
                                            {isPhone ? (
                                                <a
                                                    href={whatsappLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-[#D4AF37] hover:underline cursor-pointer"
                                                >
                                                    {detail.value}
                                                </a>
                                            ) : isEmail ? (
                                                <a
                                                    href={gmailLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-[#D4AF37] hover:underline cursor-pointer"
                                                >
                                                    {detail.value}
                                                </a>
                                            ) : (
                                                <span className="text-[#D4AF37]">{detail.value}</span>
                                            )}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-3 md:gap-4 flex-wrap justify-start">
                            <button
                                onClick={handleDownloadCV}
                                className="px-4 md:px-8 py-2 md:py-3 bg-[#D4AF37] text-white text-xs md:text-sm font-semibold tracking-wider md:tracking-widest uppercase transition-all duration-300 hover:bg-[#B8941F] transform hover:scale-105 cursor-pointer"
                            >
                                DOWNLOAD MY CV
                            </button>
                            <button
                                onClick={() => navigateToSection('home')}
                                className="px-4 md:px-6 py-2 md:py-3 border border-gray-600 text-gray-400 text-xs md:text-sm font-semibold tracking-wider md:tracking-widest uppercase transition-all duration-300 hover:border-[#D4AF37] hover:text-[#D4AF37] transform hover:scale-105 cursor-pointer flex items-center gap-2"
                            >
                                <FaHome /> BACK HOME
                            </button>
                        </div>
                    </div>
                </div>

                {/* My Resume Section */}
                <div className="w-full max-w-6xl mx-auto mb-20">
                    <h3 className="text-3xl md:text-4xl font-bold text-center mb-10 text-white font-serif">My Resume</h3>

                    <div className="flex justify-center gap-8 mb-10">
                        <button
                            onClick={() => setResumeTab('experience')}
                            className={`text-sm md:text-lg font-bold tracking-wider transition-colors duration-300 ${resumeTab === 'experience' ? 'text-[#D4AF37]' : 'text-gray-500 hover:text-white'}`}
                        >
                            EXPERIENCE
                        </button>
                        <span className="text-gray-600 self-center">|</span>
                        <button
                            onClick={() => setResumeTab('education')}
                            className={`text-sm md:text-lg font-bold tracking-wider transition-colors duration-300 ${resumeTab === 'education' ? 'text-[#D4AF37]' : 'text-gray-500 hover:text-white'}`}
                        >
                            EDUCATION
                        </button>
                    </div>

                    {/* Cards Display - Grid or Carousel based on count */}
                    {(resumeTab === 'experience' ? experienceData : educationData).length <= 3 ? (
                        // Show all cards in grid if 3 or less
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
                            {(resumeTab === 'experience' ? experienceData : educationData).map((item, index) => (
                                <div key={index} className="bg-[#2d2d2d] p-8 border-l-2 border-transparent hover:border-[#D4AF37] transition-all duration-300 group hover:-translate-y-2 relative w-full max-w-sm">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h4 className="text-xl font-bold text-white mb-1 group-hover:text-[#D4AF37] transition-colors">{item.title}</h4>
                                            <span className="text-sm text-gray-400">{item.company}</span>
                                        </div>
                                        <span className="bg-[#D4AF37] text-white text-xs font-bold px-2 py-1 rounded shadow-sm whitespace-nowrap ml-2">{item.date}</span>
                                    </div>
                                    <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        // Show carousel if more than 3 cards
                        <div className="flex justify-center items-center min-h-[300px]">
                            <div className="w-full max-w-sm mx-auto">
                                {(resumeTab === 'experience' ? experienceData : educationData).map((item, index) => (
                                    <div
                                        key={index}
                                        className={`bg-[#2d2d2d] p-8 border-l-2 border-transparent hover:border-[#D4AF37] transition-all duration-500 group hover:-translate-y-2 relative w-full ${index === currentCardIndex ? 'opacity-100 block' : 'opacity-0 hidden'
                                            }`}
                                    >
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h4 className="text-xl font-bold text-white mb-1 group-hover:text-[#D4AF37] transition-colors">{item.title}</h4>
                                                <span className="text-sm text-gray-400">{item.company}</span>
                                            </div>
                                            <span className="bg-[#D4AF37] text-white text-xs font-bold px-2 py-1 rounded shadow-sm whitespace-nowrap ml-2">{item.date}</span>
                                        </div>
                                        <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Pagination Dots - Only show if more than 3 cards */}
                    {(resumeTab === 'experience' ? experienceData : educationData).length > 3 && (
                        <div className="flex justify-center gap-2 mt-10">
                            {(resumeTab === 'experience' ? experienceData : educationData).map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentCardIndex(index)}
                                    className={`rounded-full transition-all duration-300 cursor-pointer hover:bg-[#B8941F] ${index === currentCardIndex ? 'w-8 h-2 bg-[#D4AF37]' : 'w-2 h-2 bg-gray-600 hover:bg-gray-500'
                                        }`}
                                    aria-label={`Go to card ${index + 1}`}
                                ></button>
                            ))}
                        </div>
                    )}
                </div>

                {/* My Skills Section */}
                <div className="w-full max-w-6xl mx-auto pb-10">
                    <h3 className="text-3xl md:text-4xl font-bold text-center mb-16 text-white font-serif">My Skills</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
                        {skills.map((skill, index) => (
                            <div key={index} className="relative w-full">
                                <div className="flex justify-between mb-2">
                                    <span className="text-white font-bold uppercase text-sm tracking-wider">{skill.name}</span>
                                </div>
                                <div className="w-full bg-[#2d2d2d] h-1.5 rounded-full relative mt-4">
                                    <div className="h-full bg-[#D4AF37] absolute top-0 left-0 rounded-full" style={{ width: `${skill.percent}%` }}>
                                        <span className="absolute -top-10 right-0 translate-x-1/2 bg-[#D4AF37] text-white text-xs font-bold px-1.5 py-1 rounded
                                        after:content-[''] after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-4 after:border-t-[#D4AF37] after:border-transparent">
                                            {skill.percent}%
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
