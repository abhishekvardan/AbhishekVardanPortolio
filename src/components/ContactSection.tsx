import { motion } from 'framer-motion';
import { Mail, Linkedin, Github } from 'lucide-react';

export const ContactSection = () => {
    return (
        <section className="bg-slate-900 py-20 px-6 text-center text-white relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="max-w-3xl mx-auto relative z-10 space-y-8"
            >
                <h2 className="text-4xl md:text-5xl font-display font-bold">Let's Connect</h2>
                <p className="text-slate-400 text-lg max-w-xl mx-auto">
                    I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
                </p>

                <div className="flex flex-wrap justify-center gap-4">
                    <a
                        href="mailto:contact@example.com"
                        className="flex items-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-2xl transition-all border border-white/10 group"
                    >
                        <Mail className="w-6 h-6 text-blue-400 group-hover:scale-110 transition-transform" />
                        <span className="font-semibold">Email Me</span>
                    </a>

                    <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-2xl transition-all border border-white/10 group"
                    >
                        <Linkedin className="w-6 h-6 text-blue-500 group-hover:scale-110 transition-transform" />
                        <span className="font-semibold">LinkedIn</span>
                    </a>

                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-2xl transition-all border border-white/10 group"
                    >
                        <Github className="w-6 h-6 text-purple-400 group-hover:scale-110 transition-transform" />
                        <span className="font-semibold">GitHub</span>
                    </a>
                </div>

                <div className="pt-20 border-t border-white/10 mt-20">
                    <p className="text-slate-500 text-sm">© {new Date().getFullYear()} Botta Abhishek Vardan. All rights reserved.</p>
                </div>
            </motion.div>
        </section>
    );
};
