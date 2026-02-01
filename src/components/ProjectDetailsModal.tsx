import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, Image as ImageIcon, Box, User, AlertTriangle, Check, ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Project } from '../data/projects';
import { useEffect, useState, useRef } from 'react';

interface ProjectDetailsModalProps {
    project: Project;
    onClose: () => void;
}

type Tab = 'overview' | 'ecosystem' | 'impact' | 'tech';

export const ProjectDetailsModal = ({ project, onClose }: ProjectDetailsModalProps) => {
    const [activeTab, setActiveTab] = useState<Tab>('overview');
    const [isFullScreen, setIsFullScreen] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);
    const contentRef = useRef<HTMLDivElement>(null);

    // Lock body scroll when modal is open
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const scrollTop = e.currentTarget.scrollTop;
        if (scrollTop > 50 && !isFullScreen) {
            setIsFullScreen(true);
        }
    };

    const handleBack = () => {
        setIsFullScreen(false);
        if (contentRef.current) {
            contentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    // Slider Logic
    const nextSlide = () => {
        const total = displayScreenshots.length;
        setCurrentSlide((prev) => (prev + 1) % total);
    };

    const prevSlide = () => {
        const total = displayScreenshots.length;
        setCurrentSlide((prev) => (prev - 1 + total) % total);
    };

    // Placeholder screenshots if none provided
    const displayScreenshots = project.screenshots && project.screenshots.length > 0
        ? project.screenshots
        : [
            "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=1000"
        ];

    const hasDeepDive = !!(project.problemStatement || project.coreModules);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center transition-all duration-500 ease-in-out p-0 sm:p-0">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            <motion.div
                layout
                layoutId={`card-${project.id}`}
                className={`relative bg-white shadow-2xl overflow-hidden flex flex-col transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] 
                    ${isFullScreen
                        ? 'w-full h-full rounded-none'
                        : 'w-[95%] sm:w-[90%] max-w-6xl max-h-[85vh] sm:max-h-[90vh] rounded-3xl'
                    }`}
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                transition={{
                    layout: { duration: 0.5, ease: [0.32, 0.72, 0, 1] },
                    opacity: { duration: 0.3 }
                }}
            >
                {/* Main Close Button (Always present, but color changes) */}
                <button
                    onClick={onClose}
                    className={`absolute top-4 right-4 z-50 p-2 rounded-full transition-colors backdrop-blur-md ${isFullScreen ? 'bg-slate-100 hover:bg-slate-200 text-slate-800' : 'bg-black/20 hover:bg-black/40 text-white'}`}
                >
                    <X className="w-6 h-6" />
                </button>

                {/* Hero / Header - Conditionally rendered or sized */}
                <motion.div
                    layout
                    className={`relative shrink-0 overflow-hidden ${isFullScreen ? 'h-0' : 'h-64 sm:h-80'}`}
                >
                    <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />

                    <div className="absolute bottom-0 left-0 p-8 w-full">
                        <motion.h2 layout="position" className="text-4xl md:text-5xl font-display font-bold text-white mb-2">
                            {project.title}
                        </motion.h2>
                        <motion.p layout="position" className="text-lg text-white/80 font-medium max-w-3xl leading-relaxed">
                            {project.subtitle}
                        </motion.p>
                    </div>
                </motion.div>

                {/* Compact Header for Full Screen */}
                {isFullScreen && (
                    <div className="shrink-0 px-8 py-6 border-b border-slate-200 bg-white flex justify-between items-center animate-in fade-in slide-in-from-top-4 duration-500">
                        <div className="flex items-center gap-6">
                            <button
                                onClick={handleBack}
                                className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-all font-semibold group"
                            >
                                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                                Back to Card
                            </button>
                            <div>
                                <h2 className="text-2xl font-bold text-slate-900">{project.title}</h2>
                                <p className="text-slate-500 text-sm">{project.subtitle}</p>
                            </div>
                        </div>
                        {/* Space for close button */}
                        <div className="w-8" />
                    </div>
                )}

                {/* Tabs (Only show if Deep Dive content exists) */}
                {hasDeepDive && (
                    <div className={`flex border-b border-slate-200 bg-white sticky top-0 z-40 px-8 ${isFullScreen ? 'shadow-sm' : ''}`}>
                        {(['overview', 'ecosystem', 'impact', 'tech'] as Tab[]).map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-6 py-4 text-sm font-semibold capitalize border-b-2 transition-colors ${activeTab === tab
                                    ? 'border-blue-600 text-blue-600'
                                    : 'border-transparent text-slate-500 hover:text-slate-700'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                )}

                {/* Main Content Area */}
                <div className={`grow overflow-hidden flex ${isFullScreen ? 'flex-row' : 'flex-col'}`}>

                    {/* LEFT PANEL: Content (Now First) */}
                    <div
                        ref={contentRef}
                        className={`overflow-y-auto bg-slate-50 custom-scrollbar scroll-smooth ${isFullScreen ? 'w-7/12 border-r border-slate-200' : 'w-full'}`}
                        onScroll={handleScroll}
                    >
                        <div className="p-8 max-w-5xl mx-auto space-y-12">

                            {/* TAB: OVERVIEW */}
                            {(!hasDeepDive || activeTab === 'overview') && (
                                <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    {/* Problem & Solution Grid */}
                                    {project.problemStatement && (
                                        <div className="grid md:grid-cols-2 gap-8">
                                            <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
                                                <h3 className="text-red-800 font-bold mb-3 flex items-center gap-2">
                                                    <AlertTriangle className="w-5 h-5" /> The Problem
                                                </h3>
                                                <p className="text-slate-700 leading-relaxed">{project.problemStatement}</p>
                                            </div>
                                            <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
                                                <h3 className="text-emerald-800 font-bold mb-3 flex items-center gap-2">
                                                    <Check className="w-5 h-5" /> The Solution
                                                </h3>
                                                <p className="text-slate-700 leading-relaxed">{project.solution || project.overview}</p>
                                            </div>
                                        </div>
                                    )}

                                    {/* Default Overview if no problem statement */}
                                    {!project.problemStatement && (
                                        <div>
                                            <h3 className="text-xl font-bold text-slate-900 mb-3">About the Project</h3>
                                            <p className="text-slate-600 leading-relaxed text-lg">{project.overview}</p>
                                        </div>
                                    )}

                                    {/* User Roles */}
                                    {project.userRoles && (
                                        <div>
                                            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                                <User className="w-6 h-6 text-blue-600" /> Target Users
                                            </h3>
                                            <div className="grid sm:grid-cols-2 gap-4">
                                                {project.userRoles.map((role, idx) => (
                                                    <div key={idx} className="bg-white p-5 rounded-xl shadow-sm border border-slate-100">
                                                        <h4 className="font-bold text-slate-900 mb-1">{role.role}</h4>
                                                        <p className="text-slate-500 text-sm">{role.benefits}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Links */}
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 mb-4">Project Links</h3>
                                        <div className="flex flex-wrap gap-4">
                                            {project.githubLinks ? (
                                                project.githubLinks.map((link, idx) => (
                                                    <a key={idx} href={link.url} target="_blank" rel="noreferrer"
                                                        className="flex items-center gap-2 px-5 py-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20 text-sm font-semibold">
                                                        <Github className="w-4 h-4" /> {link.label}
                                                    </a>
                                                ))
                                            ) : project.githubUrl && (
                                                <a href={project.githubUrl} target="_blank" rel="noreferrer"
                                                    className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20 font-semibold">
                                                    <Github className="w-5 h-5" /> View Code
                                                </a>
                                            )}
                                            {project.demoUrl && (
                                                <a href={project.demoUrl} target="_blank" rel="noreferrer"
                                                    className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/20 font-semibold">
                                                    <ExternalLink className="w-5 h-5" /> Live Demo
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* TAB: ECOSYSTEM (Modules) */}
                            {hasDeepDive && activeTab === 'ecosystem' && (
                                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    <h3 className="text-2xl font-bold text-slate-900">Platform Architecture</h3>
                                    <div className="grid gap-6">
                                        {project.coreModules?.map((mod, idx) => (
                                            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-6 hover:shadow-md transition-shadow">
                                                <div className="shrink-0 flex items-center justify-center w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl">
                                                    <Box className="w-8 h-8" />
                                                </div>
                                                <div className="grow">
                                                    <h4 className="text-xl font-bold text-slate-900 mb-2">{mod.title}</h4>
                                                    <p className="text-slate-600 mb-4">{mod.purpose}</p>
                                                    <div className="flex flex-wrap gap-2">
                                                        {mod.features.map((feat, i) => (
                                                            <span key={i} className="px-3 py-1 bg-slate-100 text-slate-600 text-sm rounded-lg border border-slate-200">
                                                                {feat}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* TAB: IMPACT & GALLERY */}
                            {((hasDeepDive && activeTab === 'impact') || (!hasDeepDive)) && (
                                <div className={`space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500 ${!hasDeepDive && 'pt-10 border-t border-slate-200'}`}>

                                    {/* Impact Section */}
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 mb-6 font-display">Project Impact</h3>
                                        <div className="grid sm:grid-cols-3 gap-6">
                                            {project.impact.map((item, i) => (
                                                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden group">
                                                    <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500" />
                                                    <p className="font-medium text-slate-800 relative z-10">{item}</p>
                                                    <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-slate-50 rounded-full group-hover:scale-150 transition-transform duration-500" />
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Gallery Section - Only show here if NOT in Full Screen (since FS has sidebar) */}
                                    {!isFullScreen && (
                                        <div>
                                            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                                <ImageIcon className="w-5 h-5 text-purple-600" /> Project Gallery
                                            </h3>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {displayScreenshots.map((shot, idx) => (
                                                    <div key={idx} className="group relative aspect-video rounded-2xl overflow-hidden bg-slate-100 shadow-sm hover:shadow-xl transition-all hover:scale-[1.01] cursor-pointer ring-1 ring-black/5">
                                                        <img
                                                            src={shot}
                                                            alt={`Screenshot ${idx + 1}`}
                                                            className="w-full h-full object-cover"
                                                        />
                                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* TAB: TECH STACK */}
                            {((hasDeepDive && activeTab === 'tech') || (!hasDeepDive)) && (
                                <div className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${!hasDeepDive && 'pt-10 border-t border-slate-200'}`}>
                                    <h3 className="text-xl font-bold text-slate-900 mb-6">Built With</h3>
                                    <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                                        <h4 className="font-bold text-slate-700 mb-4 text-sm uppercase tracking-wider">Technologies</h4>
                                        <div className="flex flex-wrap gap-2 mb-8">
                                            {project.techStack.map(tag => (
                                                <span key={tag} className="px-4 py-2 bg-slate-50 text-slate-700 font-medium rounded-xl border border-slate-200">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <h4 className="font-bold text-slate-700 mb-4 text-sm uppercase tracking-wider">Key Features</h4>
                                        <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
                                            {project.features.map((feat, i) => (
                                                <li key={i} className="flex items-start gap-3 text-slate-600">
                                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                                                    {feat}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* RIGHT PANEL: Screenshots (Slider in Full Screen) */}
                    {isFullScreen && (
                        <div className="w-5/12 bg-slate-50 flex flex-col items-center justify-center p-8 relative overflow-hidden border-l border-slate-200">

                            {/* Slider Background hint */}
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={`bg-${currentSlide}`}
                                    src={displayScreenshots[currentSlide]}
                                    className="absolute inset-0 w-full h-full object-cover opacity-[0.03] blur-3xl scale-125"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 0.03 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 1 }}
                                />
                            </AnimatePresence>

                            {/* Slider Title */}
                            <div className="absolute top-8 left-8 z-10 flex items-center gap-2 text-slate-400">
                                <ImageIcon className="w-4 h-4" />
                                <span className="text-xs font-bold uppercase tracking-widest">Project Gallery</span>
                            </div>

                            {/* Main Slide */}
                            <div className="relative w-full aspect-[4/3] max-h-[60vh] z-10 group">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={currentSlide}
                                        initial={{ opacity: 0, scale: 0.98 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.98 }}
                                        transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                                        className="w-full h-full rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/40 border border-slate-200 ring-4 ring-white"
                                    >
                                        <img
                                            src={displayScreenshots[currentSlide]}
                                            alt={`Screenshot ${currentSlide + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </motion.div>
                                </AnimatePresence>

                                {/* Navigation Arrows */}
                                <button
                                    onClick={prevSlide}
                                    className="absolute left-6 top-1/2 -translate-y-1/2 p-4 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-xl shadow-slate-200/50 opacity-0 group-hover:opacity-100 transition-all border border-slate-100"
                                >
                                    <ChevronLeft className="w-6 h-6" />
                                </button>
                                <button
                                    onClick={nextSlide}
                                    className="absolute right-6 top-1/2 -translate-y-1/2 p-4 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-xl shadow-slate-200/50 opacity-0 group-hover:opacity-100 transition-all border border-slate-100"
                                >
                                    <ChevronRight className="w-6 h-6" />
                                </button>
                            </div>

                            {/* Indicators */}
                            <div className="mt-10 flex gap-2.5 z-10">
                                {displayScreenshots.map((_, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setCurrentSlide(idx)}
                                        className={`h-1.5 rounded-full transition-all duration-500 ease-out ${idx === currentSlide ? 'w-10 bg-blue-600 shadow-sm shadow-blue-200' : 'w-2 bg-slate-200 hover:bg-slate-300'
                                            }`}
                                    />
                                ))}
                            </div>

                            {/* Counter */}
                            <div className="mt-5 text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] tabular-nums z-10 bg-white/80 px-3 py-1 rounded-full border border-slate-100 shadow-sm">
                                {String(currentSlide + 1).padStart(2, '0')} / {String(displayScreenshots.length).padStart(2, '0')}
                            </div>
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
};
