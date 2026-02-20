import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-black-200 text-white py-12 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-6 md:mb-0">
                        <a href="#" className="text-xl font-bold flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                                <span className="text-white font-bold">F</span>
                            </div>
                            <span>Fathima K A</span>
                        </a>
                        <p className="text-gray-400 mt-4 max-w-sm">
                            Full Stack Developer specializing in MERN stack and automotive software. Building bridge between embedded systems and modern web.
                        </p>
                    </div>

                    <div className="flex items-center gap-6">
                        <a href="https://github.com/Fathimaksalam" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                            <Github size={24} />
                        </a>
                        <a href="https://linkedin.com/in/fathima-k-a-5a683b1a0" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                            <Linkedin size={24} />
                        </a>
                        <a href="mailto:fathimaka411@gmail.com" className="text-gray-400 hover:text-white transition-colors">
                            <Mail size={24} />
                        </a>
                    </div>
                </div>

                <div className="border-t border-white/10 mt-8 pt-8 text-center text-gray-400">
                    <p>© {new Date().getFullYear()} Fathima K A. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
