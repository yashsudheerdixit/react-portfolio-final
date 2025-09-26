import React, { useState, useEffect, useRef } from 'react';

// --- Data for components (easy to update) ---
const navLinks = [
    { href: '#about', title: 'About' },
    { href: '#experience', title: 'Experience' },
    { href: '#education', title: 'Education' },
    { href: '#skills', title: 'Skills' },
    { href: '#projects', title: 'Projects' },
    { href: '#contact', title: 'Contact' },
];

const socialLinks = {
    github: { url: 'https://github.com/Phoenix3274', title: 'View on GitHub' },
    linkedin: { url: 'https://www.linkedin.com/in/yash-d-bb8106230/', title: 'Connect on LinkedIn' },
    envelope: { url: 'mailto:yashsudhirdixit16@gmail.com', title: 'Send an Email' }
};

const skills = [
    { icon: 'fab fa-python', name: 'Python' },
    { icon: 'fab fa-js-square', name: 'JavaScript' },
    { icon: 'fab fa-react', name: 'React' },
    { icon: 'fab fa-node-js', name: 'Node.js' },
    { icon: 'fas fa-database', name: 'MongoDB' },
    { icon: 'fas fa-database', name: 'PostgreSQL' },
    { icon: 'fab fa-aws', name: 'AWS' },
    { icon: 'fas fa-robot', name: 'Scikit-learn' },
    { icon: 'fas fa-comment-dots', name: 'NLTK' },
    { icon: 'fab fa-git-alt', name: 'Git' },
];

// --- Custom Hooks for effects ---
const useTyped = (elRef, options) => {
    useEffect(() => {
        if (!elRef.current || !window.Typed) return;
        const typed = new window.Typed(elRef.current, options);
        return () => typed.destroy();
    }, [elRef, options]);
};

const useFadeInSection = () => {
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                }
            });
        }, { threshold: 0.1 });

        const sections = document.querySelectorAll('.fade-in-section');
        sections.forEach((section) => observer.observe(section));
        
        return () => sections.forEach((section) => observer.unobserve(section));
    }, []);
};

const useTheme = () => {
    const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove(theme === 'dark' ? 'light' : 'dark');
        root.classList.add(theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    return [theme, setTheme];
};

const useScrollToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => setIsVisible(window.scrollY > 300);
        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    return { isVisible, scrollToTop };
};

const useCustomCursor = () => {
     useEffect(() => {
        const isTouchDevice = 'ontouchstart' in window;
        const cursorDot = document.getElementById("cursor-dot");
        const cursorOutline = document.getElementById("cursor-outline");

        if (isTouchDevice || !cursorDot || !cursorOutline) return;
        
        cursorDot.style.display = 'block';
        cursorOutline.style.display = 'block';

        const moveCursor = (e) => {
            cursorDot.style.left = `${e.clientX}px`;
            cursorDot.style.top = `${e.clientY}px`;
            cursorOutline.animate({
                left: `${e.clientX}px`,
                top: `${e.clientY}px`
            }, { duration: 500, fill: "forwards" });
        };

        const addHover = () => cursorOutline.classList.add("hover");
        const removeHover = () => cursorOutline.classList.remove("hover");

        window.addEventListener("mousemove", moveCursor);
        const interactiveElements = document.querySelectorAll("a, button");
        interactiveElements.forEach(el => {
            el.addEventListener("mouseover", addHover);
            el.addEventListener("mouseout", removeHover);
        });

        return () => {
            window.removeEventListener("mousemove", moveCursor);
             interactiveElements.forEach(el => {
                el.removeEventListener("mouseover", addHover);
                el.removeEventListener("mouseout", removeHover);
            });
        };
    }, []);
};


// --- Individual Components ---
const Header = ({ theme, setTheme }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
    
    return (
        <header className="sticky top-0 z-50 backdrop-blur-lg border-b">
            <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
                <a href="#" className="text-xl font-bold text-header">Yash Dixit</a>
                <div className="hidden md:flex items-center space-x-6 text-base">
                    {navLinks.map(link => <a key={link.href} href={link.href} className="text-nav">{link.title}</a>)}
                    <a href="https://drive.google.com/file/d/1rl9r0NVN_RJiuoYl94efvYW5d_4Bvqis/view?usp=drivesdk" target="_blank" rel="noopener noreferrer" className="ml-4 px-4 py-2 border border-indigo-600 dark:border-blue-400 text-indigo-600 dark:text-blue-400 rounded-md hover:bg-indigo-600/10 dark:hover:bg-blue-400/10 transition-colors">Resume</a>
                </div>
                <div className="flex items-center">
                    <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-2 rounded-full text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800">
                        {theme === 'dark' ? <i className="fas fa-sun"></i> : <i className="fas fa-moon"></i>}
                    </button>
                    <button onClick={toggleMenu} className="md:hidden ml-4 p-2 rounded-full text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800">
                        <i className="fas fa-bars text-xl"></i>
                    </button>
                </div>
            </nav>
            {isMobileMenuOpen && (
                <div className="md:hidden mobile-menu">
                    {navLinks.map(link => <a key={link.href} href={link.href} onClick={() => setIsMobileMenuOpen(false)} className="block py-3 px-6 text-nav">{link.title}</a>)}
                    <div className="px-6 py-4">
                        <a href="https://drive.google.com/file/d/1rl9r0NVN_RJiuoYl94efvYW5d_4Bvqis/view?usp=drivesdk" target="_blank" rel="noopener noreferrer" className="block text-center w-full px-4 py-2 border border-indigo-600 dark:border-blue-400 text-indigo-600 dark:text-blue-400 rounded-md hover:bg-indigo-600/10 dark:hover:bg-blue-400/10 transition-colors">Resume</a>
                    </div>
                </div>
            )}
        </header>
    );
};

const Hero = () => {
    const typedEl = useRef(null);
    useTyped(typedEl, {
        strings: ['AI & Machine Learning Engineer.', 'Full-Stack Developer.'],
        typeSpeed: 50,
        backSpeed: 30,
        loop: true,
    });

    return (
        <section id="hero" className="min-h-screen flex flex-col justify-center items-center text-center">
            <div className="fade-in-section">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold hero-text-main">Hi, I'm Yash Sudheer Dixit.</h1>
                <p className="mt-4 text-xl sm:text-2xl md:text-3xl hero-text-sub">
                    I'm an <span ref={typedEl} className="font-semibold text-indigo-600 dark:text-blue-400"></span>
                </p>
                <div className="mt-12">
                    <a href="#projects" className="pulse-btn bg-indigo-600 dark:bg-blue-600 text-white font-semibold px-8 py-4 rounded-md hover:bg-indigo-700 dark:hover:bg-blue-700 transition-colors text-lg">
                        View My Work
                    </a>
                </div>
            </div>
        </section>
    );
};

// ... (Other components like About, Experience, Education would go here, same as before)
const About = () => (
    <section id="about" className="py-20 md:py-32 fade-in-section">
        <h2 className="section-title relative text-center text-3xl md:text-4xl font-bold mb-16">About Me</h2>
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-10 lg:gap-16">
            <img src="https://i.postimg.cc/5NgtG1XS/Profile-Photo.jpg" alt="Yash Sudheer Dixit" className="w-48 h-48 md:w-60 md:h-60 rounded-full object-cover shadow-lg flex-shrink-0" />
            <div className="text-lg space-y-4 text-center md:text-left">
                <p>Hello! I'm an Artificial Intelligence student with a passion for bridging the gap between data-driven insights and tangible user experiences. My goal is to not just build applications, but to create intelligent systems that are both powerful and intuitive.</p>
                <p>I have hands-on experience in the entire development lifecycle, from architecting scalable back-end systems to designing responsive front-end interfaces and deploying on the cloud.</p>
            </div>
        </div>
    </section>
);

const Experience = () => (
     <section id="experience" className="py-20 md:py-32 fade-in-section">
        <h2 className="section-title relative text-center text-3xl md:text-4xl font-bold mb-16">Work Experience</h2>
        <div className="max-w-3xl mx-auto">
            <div className="card p-8 rounded-lg">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                    <div>
                        <h3 className="text-xl font-bold">Intern</h3>
                        <p className="font-semibold text-indigo-600 dark:text-blue-400">Acmegrade Private Limited</p>
                    </div>
                    <p className="text-sm text-left sm:text-right font-medium text-gray-500 dark:text-gray-400 mt-2 sm:mt-0">Jul 2024 - Aug 2024</p>
                </div>
                <ul className="mt-4 list-disc list-inside space-y-2">
                    <li>Developed and trained machine learning models to solve real-world business problems, gaining practical experience in the end-to-end ML pipeline.</li>
                    <li>Collaborated with a team to preprocess and analyze large datasets, contributing to a project that improved data-driven insights.</li>
                    <li>Presented findings and model performance to team members, honing my ability to communicate complex technical concepts.</li>
                </ul>
            </div>
        </div>
    </section>
);

const Education = () => (
    <section id="education" className="py-20 md:py-32 fade-in-section">
        <h2 className="section-title relative text-center text-3xl md:text-4xl font-bold mb-16">Education</h2>
        <div className="max-w-3xl mx-auto">
            <div className="card p-8 rounded-lg">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                    <div>
                        <h3 className="text-xl font-bold">B.Tech, Artificial Intelligence</h3>
                        <p className="font-semibold text-indigo-600 dark:text-blue-400">G.H. Raisoni College of Engineering, Nagpur</p>
                    </div>
                    <p className="text-sm text-left sm:text-right font-medium text-gray-500 dark:text-gray-400 mt-2 sm:mt-0">2022 - 2026</p>
                </div>
            </div>
        </div>
    </section>
);

const Skills = () => (
     <section id="skills" className="py-20 md:py-32 fade-in-section">
        <h2 className="section-title relative text-center text-3xl md:text-4xl font-bold mb-16">My Tech Stack</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 max-w-5xl mx-auto">
            {skills.map((skill, index) => (
                <div key={skill.name} className="skill-card card p-6 rounded-lg text-center transition-transform hover:-translate-y-2" style={{ transitionDelay: `${index * 50}ms`}}>
                    <i className={`${skill.icon} text-5xl text-indigo-500`}></i>
                    <p className="mt-4 font-semibold">{skill.name}</p>
                </div>
            ))}
        </div>
    </section>
);

const Projects = () => (
     <section id="projects" className="py-20 md:py-32 fade-in-section">
        <h2 className="section-title relative text-center text-3xl md:text-4xl font-bold mb-16">Projects</h2>
        <div className="grid md:grid-cols-2 gap-10 items-center mb-20">
            <div className="card rounded-lg overflow-hidden shadow-2xl order-1 md:order-2">
                <img src="https://placehold.co/600x400/ffffff/1f2937?text=Project+Dashboard+UI" alt="CRUD Application Screenshot" className="w-full h-full object-cover" />
            </div>
            <div className="text-center md:text-left order-2 md:order-1">
                <p className="text-sm font-semibold text-indigo-600 dark:text-blue-400">Featured Project</p>
                <h3 className="text-3xl font-bold mt-2">Full-Stack CRUD Application</h3>
                <div className="card p-6 rounded-lg mt-4 text-left">
                    <p>Engineered a full-stack platform to streamline data management. The application features a secure, scalable Node.js backend with a RESTful API and a dynamic, responsive user interface built with React. Deployed on AWS to ensure high availability.</p>
                     <div className="flex gap-4 mt-4">
                        <a href={socialLinks.github.url} target="_blank" title={socialLinks.github.title} className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-blue-400 text-2xl"><i className="fab fa-github"></i></a>
                        <a href="#" target="_blank" title="View Live Demo" className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-blue-400 text-2xl"><i className="fas fa-external-link-alt"></i></a>
                    </div>
                </div>
                <div className="flex flex-wrap gap-2 mt-4 justify-center md:justify-start">
                    {['React', 'Node.js', 'MongoDB', 'PostgreSQL', 'AWS'].map(tag => <span key={tag} className="tag px-3 py-1 rounded-full font-medium text-sm">{tag}</span>)}
                </div>
            </div>
        </div>
         <h3 className="text-2xl text-center font-bold mb-12">Other Noteworthy Projects</h3>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="card rounded-lg p-8 flex flex-col">
                 <div className="flex justify-between items-center mb-3">
                    <h3 className="text-2xl font-bold">Sentiment Analysis</h3>
                    <div className="flex gap-4">
                        <a href={socialLinks.github.url} target="_blank" title={socialLinks.github.title} className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-blue-400 text-2xl"><i className="fab fa-github"></i></a>
                        <a href="#" target="_blank" title="View Live Demo" className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-blue-400 text-2xl"><i className="fas fa-external-link-alt"></i></a>
                    </div>
                </div>
                <p className="mb-6 flex-grow">Delivered a machine learning solution that classifies text data with 85% accuracy. This project involved the full ML pipeline, from data preprocessing with NLTK to model training and evaluation.</p>
                <div className="flex flex-wrap gap-2">
                    {['Python', 'Scikit-learn', 'NLTK'].map(tag => <span key={tag} className="tag px-3 py-1 rounded-full font-medium text-sm">{tag}</span>)}
                </div>
            </div>
            <div className="card rounded-lg p-8 flex flex-col">
                 <div className="flex justify-between items-center mb-3">
                    <h3 className="text-2xl font-bold">Data Visualization Dashboard</h3>
                     <div className="flex gap-4">
                        <a href={socialLinks.github.url} target="_blank" title={socialLinks.github.title} className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-blue-400 text-2xl"><i className="fab fa-github"></i></a>
                        <a href="#" target="_blank" title="View Live Demo" className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-blue-400 text-2xl"><i className="fas fa-external-link-alt"></i></a>
                    </div>
                </div>
                <p className="mb-6 flex-grow">A placeholder for another great project. You can describe a data visualization dashboard, a mobile-first web app, or another technical achievement here.</p>
                <div className="flex flex-wrap gap-2">
                     {['Python', 'Pandas', 'Matplotlib'].map(tag => <span key={tag} className="tag px-3 py-1 rounded-full font-medium text-sm">{tag}</span>)}
                </div>
            </div>
        </div>
    </section>
);

const Contact = () => (
     <section id="contact" className="py-20 md:py-32 text-center fade-in-section">
        <h2 className="section-title relative text-3xl md:text-4xl font-bold mb-8">Get In Touch</h2>
        <p className="text-lg mt-4 mb-8 max-w-2xl mx-auto">I'm currently seeking new opportunities and am always open to connecting. Whether you have a question or a potential collaboration in mind, I would love to hear from you.</p>
         <div className="max-w-xl mx-auto contact-form">
            <form action="https://formspree.io/f/xkgzybqy" method="POST" className="text-left space-y-6">
                <div>
                    <input type="email" name="email" required placeholder="Your Email" className="w-full px-4 py-3 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
                <div>
                    <textarea name="message" rows="5" required placeholder="Your Message" className="w-full px-4 py-3 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none"></textarea>
                </div>
                <div className="text-center pt-4">
                    <button type="submit" className="bg-indigo-600 text-white font-semibold px-8 py-3 rounded-md hover:bg-indigo-700 transition-colors">
                        Send Message
                    </button>
                </div>
            </form>
        </div>
    </section>
);

const Footer = () => (
    <footer className="text-center py-8 text-gray-600 dark:text-gray-400 text-sm border-t">
        <div className="flex justify-center gap-6 mb-4">
            <a href={socialLinks.github.url} target="_blank" rel="noopener noreferrer" className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-blue-400 text-xl"><i className="fab fa-github"></i></a>
            <a href={socialLinks.linkedin.url} target="_blank" rel="noopener noreferrer" className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-blue-400 text-xl"><i className="fab fa-linkedin"></i></a>
            <a href={socialLinks.envelope.url} className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-blue-400 text-xl"><i className="fas fa-envelope"></i></a>
        </div>
        <p>Designed & Built by Yash Sudheer Dixit</p>
    </footer>
);

// --- Main App Component ---
export default function App() {
    const [theme, setTheme] = useTheme();
    const { isVisible, scrollToTop } = useScrollToTop();
    
    useFadeInSection();
    useCustomCursor();
    
    return (
        <div className={`transition-colors duration-500`}>
            <div id="cursor-dot"></div>
            <div id="cursor-outline"></div>
            
            <div className="hidden lg:flex flex-col gap-6 fixed left-6 lg:left-10 bottom-1/2 transform translate-y-1/2 z-40">
                 <a href={socialLinks.github.url} target="_blank" title={socialLinks.github.title} className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-blue-400 text-2xl transition-transform hover:scale-125"><i className="fab fa-github"></i></a>
                 <a href={socialLinks.linkedin.url} target="_blank" title={socialLinks.linkedin.title} className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-blue-400 text-2xl transition-transform hover:scale-125"><i className="fab fa-linkedin"></i></a>
                 <a href={socialLinks.envelope.url} title={socialLinks.envelope.title} className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-blue-400 text-2xl transition-transform hover:scale-125"><i className="fas fa-envelope"></i></a>
            </div>

            <button id="scroll-to-top" onClick={scrollToTop} title="Scroll to top" className={isVisible ? 'visible' : ''}>
                <i className="fas fa-arrow-up"></i>
            </button>
            
            <Header theme={theme} setTheme={setTheme} />
            <main className="container mx-auto px-6">
                <Hero />
                <About />
                <Experience />
                <Education />
                <Skills />
                <Projects />
                <Contact />
            </main>
            <Footer />
        </div>
    );
}

