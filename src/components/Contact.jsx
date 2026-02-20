import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import { Send, Phone, Mail, Linkedin } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';

const Contact = () => {
    const formRef = useRef();
    const [form, setForm] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        // TODO: Replace these with your actual EmailJS keys
        // Get these from your EmailJS dashboard: https://dashboard.emailjs.com/admin/account
        const SERVICE_ID = 'service_49uqovf';
        const TEMPLATE_ID = 'template_y4yxads';
        const PUBLIC_KEY = 'JzcXZRcQrElYUcLgk';

        emailjs.send(
            SERVICE_ID,
            TEMPLATE_ID,
            {
                name: form.name,
                mail: form.email, // Matched to {{mail}} in your template
                message: form.message,
                time: new Date().toLocaleString(), // Matched to {{time}} in your template
                to_name: "Fathima K A",
            },
            PUBLIC_KEY
        )
            .then(() => {
                setLoading(false);
                alert('Thank you. I will get back to you as soon as possible.');
                setForm({
                    name: '',
                    email: '',
                    message: '',
                });
            }, (error) => {
                setLoading(false);
                console.error(error);
                alert(`Something went wrong: ${error.text || error.message || 'Unknown error'}`);
            });
    };

    return (
        <section id="contact" className="py-20 bg-black-100 relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <Canvas>
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[10, 10, 5]} intensity={1} />
                    <Sphere args={[1, 100, 200]} scale={3} position={[3, 0, -5]}>
                        <MeshDistortMaterial
                            color="#915eff"
                            attach="material"
                            distort={0.3}
                            speed={1.5}
                        />
                    </Sphere>
                </Canvas>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">Get in touch</p>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact.</h2>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <div className="space-y-8">
                            <a href="mailto:fathimaka411@gmail.com" className="flex items-center gap-4 bg-black-200 border border-white/5 p-6 rounded-2xl hover:bg-slate-800 transition-all cursor-pointer shadow-card">
                                <div className="w-12 h-12 bg-indigo-900/30 rounded-full flex items-center justify-center">
                                    <Mail className="text-indigo-400" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-white">Email</h3>
                                    <p className="text-gray-400">fathimaka411@gmail.com</p>
                                </div>
                            </a>

                            <a href="tel:+916238090693" className="flex items-center gap-4 bg-black-200 border border-white/5 p-6 rounded-2xl hover:bg-slate-800 transition-all cursor-pointer shadow-card">
                                <div className="w-12 h-12 bg-indigo-900/30 rounded-full flex items-center justify-center">
                                    <Phone className="text-indigo-400" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-white">Phone</h3>
                                    <p className="text-gray-400">+91 6238090693</p>
                                </div>
                            </a>

                            <a href="https://linkedin.com/in/fathima-k-a-5a683b1a0" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-black-200 border border-white/5 p-6 rounded-2xl hover:bg-slate-800 transition-all cursor-pointer shadow-card">
                                <div className="w-12 h-12 bg-indigo-900/30 rounded-full flex items-center justify-center">
                                    <Linkedin className="text-indigo-400" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-white">LinkedIn</h3>
                                    <p className="text-gray-400">Connect with me</p>
                                </div>
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        viewport={{ once: true }}
                        className="bg-black-200 p-8 rounded-2xl border border-white/5 shadow-card"
                    >
                        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-white font-medium mb-2">Your Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="What's your name?"
                                    className="bg-black-100 py-4 px-6 placeholder:text-gray-500 text-white rounded-lg outline-none border-none font-medium w-full"
                                />
                            </div>
                            <div>
                                <label className="block text-white font-medium mb-2">Your Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="What's your email?"
                                    className="bg-black-100 py-4 px-6 placeholder:text-gray-500 text-white rounded-lg outline-none border-none font-medium w-full"
                                />
                            </div>
                            <div>
                                <label className="block text-white font-medium mb-2">Your Message</label>
                                <textarea
                                    rows={4}
                                    name="message"
                                    value={form.message}
                                    onChange={handleChange}
                                    placeholder="What do you want to say?"
                                    className="bg-black-100 py-4 px-6 placeholder:text-gray-500 text-white rounded-lg outline-none border-none font-medium w-full"
                                />
                            </div>
                            <button
                                type="submit"
                                className="bg-indigo-600 py-3 px-8 outline-none w-fit text-white font-bold shadow-md shadow-primary rounded-xl hover:bg-indigo-700 transition-all flex items-center gap-2"
                            >
                                {loading ? 'Sending...' : 'Send Message'} <Send size={20} />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
