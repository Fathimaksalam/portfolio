import React from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { Github, ExternalLink, Wrench } from 'lucide-react';

const projects = [
    {
        title: "Garage Management System",
        description: "Full-stack MERN application for managing vehicle services, customer details, and service appointments. Features include JWT authentication, automated email notifications via Node Mailer, and file upload capabilities.",
        tags: [
            { name: "React.js", color: "text-blue-500" },
            { name: "Node.js", color: "text-green-500" },
            { name: "MongoDB", color: "text-pink-500" },
            { name: "JWT", color: "text-yellow-500" }
        ],
        links: {
            github: "https://github.com/Start-Up-Incubation/Garage-Management",
            demo: "#"
        }
    },
    {
        title: "Hospital Management System",
        description: "Node.js-based web application with responsive UI design and full CRUD operations. Implements secure user authentication and role-based access control for managing patient records.",
        tags: [
            { name: "Node.js", color: "text-green-500" },
            { name: "Express.js", color: "text-gray-500" },
            { name: "MongoDB", color: "text-pink-500" },
            { name: "Bootstrap", color: "text-purple-500" }
        ],
        links: {
            github: "https://github.com/Start-Up-Incubation/Hospital-Management",
            demo: "#"
        }
    },
    {
        title: "SkillStack",
        description: "Full-stack web application designed to help users organize, manage, and analyze their skills through a clean UI, secure authentication, and structured dashboards.",
        tags: [
            { name: "React.js", color: "text-blue-500" },
            { name: "Flask", color: "text-gray-500" },
            { name: "SQLite", color: "text-blue-400" },
            { name: "JWT", color: "text-yellow-500" }
        ],
        links: {
            github: "https://github.com/Fathimaksalam/SkillStack_Frontend",
            demo: "https://skillstack-frontend-3a8v.onrender.com/"
        }
    }
];

const Projects = () => {
    return (
        <section id="projects" className="py-20 bg-black-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">My work</p>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Featured Projects.</h2>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                            viewport={{ once: true }}
                        >
                            <Tilt
                                tiltMaxAngleX={5}
                                tiltMaxAngleY={5}
                                scale={1.02}
                                transitionSpeed={450}
                                className="h-full"
                            >
                                <div className="bg-black-200 p-8 rounded-2xl border border-white/5 shadow-card hover:shadow-indigo-500/20 transition-all h-full flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="p-3 bg-indigo-900/30 rounded-full">
                                                <Wrench className="text-indigo-400" size={24} />
                                            </div>
                                            <div className="flex gap-4">
                                                <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                                    <Github size={20} />
                                                </a>
                                                <a href={project.links.demo} className="text-gray-400 hover:text-white transition-colors">
                                                    <ExternalLink size={20} />
                                                </a>
                                            </div>
                                        </div>

                                        <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                                        <p className="text-gray-400 mb-6 leading-relaxed">
                                            {project.description}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap gap-3 mt-auto">
                                        {project.tags.map((tag, i) => (
                                            <span key={i} className={`text-sm font-medium ${tag.color}`}>
                                                #{tag.name}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </Tilt>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
