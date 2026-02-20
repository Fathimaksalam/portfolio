import React from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { ShieldCheck } from 'lucide-react';

const skillsData = [
    { name: 'JavaScript', icon: 'fab fa-js-square', color: 'text-yellow-500', bg: 'bg-black-200 border-white/5' },
    { name: 'React.js', icon: 'fab fa-react', color: 'text-blue-500', bg: 'bg-black-200 border-white/5' },
    { name: 'Node.js', icon: 'fab fa-node-js', color: 'text-green-500', bg: 'bg-black-200 border-white/5' },
    { name: 'MongoDB', icon: 'fas fa-database', color: 'text-green-500', bg: 'bg-black-200 border-white/5' },
    { name: 'Express.js', icon: 'fas fa-server', color: 'text-gray-400', bg: 'bg-black-200 border-white/5' },
    { name: 'Tailwind CSS', icon: 'fab fa-css3-alt', color: 'text-cyan-500', bg: 'bg-black-200 border-white/5' },
    { name: 'C / Embedded C', icon: 'fas fa-copyright', color: 'text-blue-600', bg: 'bg-black-200 border-white/5' },
    { name: 'Python', icon: 'fab fa-python', color: 'text-yellow-400', bg: 'bg-black-200 border-white/5' },
    { name: 'MISRA C', icon: 'fas fa-shield-alt', color: 'text-green-500', bg: 'bg-black-200 border-white/5' },
    { name: 'ISO 26262', icon: ShieldCheck, color: 'text-red-500', bg: 'bg-black-200 border-white/5' },
    { name: 'Git/GitHub', icon: 'fab fa-git-alt', color: 'text-orange-600', bg: 'bg-black-200 border-white/5' },
    { name: 'MATLAB', icon: 'fas fa-chart-line', color: 'text-orange-500', bg: 'bg-black-200 border-white/5' },
];

const Skills = () => {
    return (
        <section id="skills" className="py-20 bg-black-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">My abilities</p>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Technical Skills.</h2>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {skillsData.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <Tilt
                                tiltMaxAngleX={15}
                                tiltMaxAngleY={15}
                                scale={1.05}
                                transitionSpeed={450}
                                className="h-full"
                            >
                                <div className={`${skill.bg} border p-6 rounded-2xl shadow-card hover:shadow-indigo-500/20 transition-all h-full flex flex-col items-center justify-center gap-4 cursor-pointer`}>
                                    <div className={`text-4xl ${skill.color}`}>
                                        {typeof skill.icon === 'string' ? (
                                            <i className={skill.icon}></i>
                                        ) : (
                                            <skill.icon size={40} />
                                        )}
                                    </div>
                                    <h3 className="font-semibold text-gray-200">{skill.name}</h3>
                                </div>
                            </Tilt>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
