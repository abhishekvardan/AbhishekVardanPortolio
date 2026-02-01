import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { Project } from '../data/projects';
import { Cpu, Globe, TrendingUp } from 'lucide-react';

interface ProjectSectionProps {
    project: Project;
    index: number;
    onOpenDetails: () => void;
}

export const ProjectSection = ({ project, index, onOpenDetails }: ProjectSectionProps) => {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.9, 1], [0, 1, 1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.2, 0.9, 1], [0.8, 1, 1, 0.8]);

    return (
        <section
            ref={ref}
            className="min-h-screen flex items-center justify-center p-6 relative py-20"
            id={`project-${project.id}`}
        >
            <motion.div
                style={{ opacity, scale }}
                className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
            >
                {/* Left Side: Title & Overview */}
                <div className="space-y-8 backdrop-blur-md bg-white/90 p-8 rounded-3xl border border-white/50 shadow-xl ring-1 ring-slate-900/5">
                    <div className="space-y-4">
                        <span className="text-sm font-medium tracking-widest uppercase text-slate-500">
                            0{index + 1} — {project.techStack[0]}
                        </span>
                        <h2 className="text-5xl md:text-7xl font-display font-bold text-slate-900 leading-tight">
                            {project.title}
                        </h2>
                        <p className="text-xl md:text-2xl font-light text-slate-600">
                            {project.subtitle}
                        </p>
                    </div>

                    <p className="text-lg text-slate-700 leading-relaxed max-w-xl font-medium">
                        {project.overview}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-4">
                        {project.techStack.map((tech) => (
                            <span
                                key={tech}
                                className="px-4 py-2 rounded-full border border-slate-200 bg-white text-sm text-slate-700 shadow-sm"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>

                    <button
                        onClick={onOpenDetails}
                        className="group flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-full font-semibold hover:bg-slate-800 transition-all hover:scale-105 shadow-lg shadow-slate-900/20 mt-4"
                    >
                        View Project Details
                        <motion.span
                            initial={{ x: 0 }}
                            whileHover={{ x: 5 }}
                        >
                            →
                        </motion.span>
                    </button>
                </div>

                {/* Right Side: Features & Impact Cards */}
                <div className="space-y-6">
                    <div className="grid gap-6">
                        {/* What It Does Card */}
                        <div className="p-8 rounded-2xl bg-white/95 border border-white/50 backdrop-blur-md hover:bg-white transition-colors shadow-2xl ring-1 ring-slate-900/5">
                            <div className="flex items-center gap-3 mb-4">
                                <Globe className="w-6 h-6 text-slate-700" />
                                <h3 className="text-xl font-semibold text-slate-900">Core Capabilities</h3>
                            </div>
                            <ul className="space-y-3">
                                {project.whatItDoes.map((item, i) => (
                                    <li key={i} className="flex gap-3 text-slate-600">
                                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2.5 shrink-0" />
                                        <span className="text-sm md:text-base font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Features & Impact Split */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="p-6 rounded-2xl bg-white/95 border border-white/50 backdrop-blur-md shadow-lg ring-1 ring-slate-900/5">
                                <div className="flex items-center gap-2 mb-4">
                                    <Cpu className="w-5 h-5 text-slate-700" />
                                    <h3 className="font-semibold text-slate-900">Features</h3>
                                </div>
                                <ul className="space-y-2">
                                    {project.features.slice(0, 3).map((feat, i) => (
                                        <li key={i} className="text-sm text-slate-600 font-medium">• {feat}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="p-6 rounded-2xl bg-white/95 border border-white/50 backdrop-blur-md shadow-lg ring-1 ring-slate-900/5">
                                <div className="flex items-center gap-2 mb-4">
                                    <TrendingUp className="w-5 h-5 text-slate-700" />
                                    <h3 className="font-semibold text-slate-900">Impact</h3>
                                </div>
                                <ul className="space-y-2">
                                    {project.impact.slice(0, 3).map((imp, i) => (
                                        <li key={i} className="text-sm text-slate-600 font-medium">• {imp}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};
