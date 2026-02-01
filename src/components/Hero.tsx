import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export const Hero = () => {
    return (
        <section className="min-h-screen flex flex-col items-center justify-center relative px-6 text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl mx-auto space-y-8"
            >
                <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter text-slate-900">
                    Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Intelligence</span>
                </h1>
                <p className="text-xl md:text-2xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                    Showcasing a collection of AI-driven platforms, financial tools, and enterprise solutions.
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce"
            >
                <ArrowDown className="w-8 h-8 text-slate-400" />
            </motion.div>
        </section>
    );
};
