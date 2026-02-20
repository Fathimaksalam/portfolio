import React from 'react';
import { motion } from 'framer-motion';
import { User, Code, Server, Database } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="py-20 bg-black-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">Introduction</p>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Overview.
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="md:col-span-2 space-y-6 text-lg text-gray-400 leading-relaxed"
                    >
                        <p>
                            I am <span className="font-semibold text-indigo-400">Fathima K A</span>, a results-driven software developer with 4 years of specialized experience in the automotive domain and modern full-stack development. My expertise spans from embedded C programming for automotive ECUs following MISRA and ISO 26262 standards to building scalable web applications using the MERN stack.
                        </p>
                        <p>
                            My journey began in the rigorous world of automotive embedded systems at Bosch, where I developed safety-critical software for global clients. This experience instilled in me a deep appreciation for robust, well-tested code. Now, I'm channeling that discipline into creating efficient, scalable web applications.
                        </p>
                        <p>
                            I excel at translating complex requirements into robust, efficient software solutions and have a proven track record of delivering high-quality projects for global automotive clients including Daimler, MAN-LA, and FPT.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="bg-black-200 p-8 rounded-2xl border border-white/5 shadow-card hover:shadow-indigo-500/10 transition-shadow"
                    >
                        <h3 className="text-xl font-bold text-white mb-6">Quick Facts</h3>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-indigo-900/30 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                                    <User size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white">Experience</h4>
                                    <p className="text-gray-400">4+ Years</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-purple-900/30 border border-purple-500/30 flex items-center justify-center text-purple-400">
                                    <Code size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white">Education</h4>
                                    <p className="text-gray-400">M.Tech in Electronics & Comm.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-green-900/30 border border-green-500/30 flex items-center justify-center text-green-400">
                                    <Database size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white">Domains</h4>
                                    <p className="text-gray-400">Automotive, Web Development</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
