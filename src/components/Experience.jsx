import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const experiences = [
    {
        title: "Full Stack Developer",
        company: "Inmakes Infotech Pvt Ltd, Kochi",
        date: "2025 - Present",
        description: [
            "Develop responsive web applications using React.js, HTML5, CSS3, and Bootstrap",
            "Build and deploy RESTful APIs with Node.js and Express.js integrated with MongoDB",
            "Implement database operations using Mongoose ODM with comprehensive API testing via Postman",
            "Employ Git version control and Agile methodologies using JIRA for project tracking"
        ]
    },
    {
        title: "Software Engineer",
        company: "Bosch Global Software Technologies, Bangalore",
        date: "2020 - 2025",
        description: [
            "Developed and validated embedded automotive software in C following V-Model and MISRA standards, ensuring 100% safety compliance across multiple ECU platforms",
            "Designed and tested control systems using ETAS ASCET, achieving 15% improvement in system efficiency through optimized algorithms",
            "Executed comprehensive unit and HIL testing for 10+ modules to validate performance and reliability prior to production release",
            "Collaborated with global OEM clients including Daimler, MAN-LA, and Nikola to deliver software packages on schedule with zero post-delivery rework",
            "Created and maintained internal documentation portal, improving onboarding and troubleshooting efficiency by 30%"
        ]
    }
];

const Experience = () => {
    return (
        <section id="experience" className="py-20 bg-black-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">What I have done so far</p>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Work Experience.</h2>
                </motion.div>

                <div className="relative ml-3 md:ml-6 space-y-12">
                    <motion.div
                        className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-900 origin-top"
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        transition={{ duration: 1.5 }}
                        viewport={{ once: true }}
                    />
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="relative pl-8 md:pl-12"
                        >
                            <div className="absolute -left-[11px] top-0 w-6 h-6 bg-indigo-600 rounded-full border-4 border-black-100 shadow-lg shadow-indigo-500/50"></div>

                            <div className="bg-black-200 p-8 rounded-2xl border border-white/5 shadow-card hover:shadow-indigo-500/10 transition-shadow">
                                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                        <Briefcase className="text-indigo-500" size={20} />
                                        {exp.title}
                                    </h3>
                                    <span className="inline-block px-4 py-1 bg-indigo-900/30 text-indigo-300 border border-indigo-500/30 rounded-full font-medium text-sm mt-2 md:mt-0">
                                        {exp.date}
                                    </span>
                                </div>
                                <p className="text-indigo-400 font-medium mb-6">{exp.company}</p>
                                <ul className="space-y-3 text-gray-400">
                                    {exp.description.map((item, idx) => (
                                        <li key={idx} className="flex items-start">
                                            <span className="text-green-400 mr-3 mt-1">✔</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
