import React from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { Download, Send, Cpu, Code } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black-100">
            {/* 3D Background Elements */}
            <div className="absolute inset-0 z-0">
                <Canvas>
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[10, 10, 5]} intensity={1} />
                    <Sphere args={[1, 100, 200]} scale={2.5} position={[2, 0, -2]}>
                        <MeshDistortMaterial
                            color="#4f46e5"
                            attach="material"
                            distort={0.5}
                            speed={2}
                        />
                    </Sphere>
                    <Sphere args={[1, 100, 200]} scale={2.1} position={[-2, -1, -3]}>
                        <MeshDistortMaterial
                            color="#915eff"
                            attach="material"
                            distort={0.4}
                            speed={1.5}
                        />
                    </Sphere>
                    <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
                </Canvas>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-20">
                <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="md:w-1/2 text-center md:text-left"
                    >
                        <div className="inline-block px-4 py-2 bg-indigo-900/50 text-indigo-300 border border-indigo-700 rounded-full font-medium mb-6 backdrop-blur-sm">
                            Full Stack Developer
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                            Bridging <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Automotive Rigor</span> with <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Full-Stack Agility</span>
                        </h1>
                        <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto md:mx-0">
                            Software developer with 4+ years of professional experience in both automotive embedded systems and modern web development.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                            <a
                                href="#contact"
                                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-lg font-medium hover:opacity-90 transition-all shadow-lg shadow-indigo-500/30 flex items-center justify-center gap-2 transform hover:-translate-y-1"
                            >
                                <Send size={20} /> Get in Touch
                            </a>
                            <a
                                href="/resume.pdf"
                                download
                                className="border-2 border-indigo-500 text-indigo-400 px-8 py-3 rounded-lg font-medium hover:bg-indigo-900/30 transition-all flex items-center justify-center gap-2 transform hover:-translate-y-1"
                            >
                                <Download size={20} /> Download CV
                            </a>
                        </div>
                    </motion.div>

                    {/* Profile Image with 3D feel */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="md:w-1/2 flex justify-center perspective-1000"
                    >
                        <div className="relative w-72 h-72 md:w-96 md:h-96">
                            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full blur-3xl opacity-20 animate-pulse"></div>
                            <motion.div
                                animate={{ y: [0, -20, 0] }}
                                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                                className="relative w-full h-full rounded-full shadow-2xl overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-indigo-900/10 mix-blend-overlay z-10"></div>
                                <div className="absolute inset-0 shadow-[inset_0_0_60px_10px_#100d25] z-10 rounded-full"></div>
                                <img
                                    src="/profile.png"
                                    alt="Fathima K A"
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        e.target.src = 'https://ui-avatars.com/api/?name=Fathima+KA&background=4f46e5&color=fff&size=512';
                                    }}
                                />
                            </motion.div>
                            {/* Floating elements around image */}
                            <motion.div
                                animate={{ y: [0, -15, 0] }}
                                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                                className="absolute -top-4 -right-4 bg-black-200/80 backdrop-blur-md border border-indigo-500/30 p-4 rounded-2xl shadow-[0_0_15px_rgba(99,102,241,0.3)] flex items-center justify-center gap-2"
                            >
                                <Cpu className="text-indigo-400" size={24} />
                            </motion.div>
                            <motion.div
                                animate={{ y: [0, 15, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
                                className="absolute -bottom-4 -left-4 bg-black-200/80 backdrop-blur-md border border-purple-500/30 p-4 rounded-2xl shadow-[0_0_15px_rgba(168,85,247,0.3)] flex items-center justify-center gap-2"
                            >
                                <Code className="text-purple-400" size={24} />
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
