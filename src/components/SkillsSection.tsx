import { motion } from 'framer-motion';
import { Code2, Smartphone, Database, Brain, Globe, Terminal } from 'lucide-react';

export const SkillsSection = () => {
    const skills = [
        {
            category: "Mobile Development",
            icon: <Smartphone className="w-8 h-8 text-blue-500" />,
            items: ["Flutter", "Dart", "iOS & Android", "State Management (Riverpod, Bloc)"]
        },
        {
            category: "Web & Frontend",
            icon: <Globe className="w-8 h-8 text-cyan-500" />,
            items: ["React.js", "TypeScript", "Tailwind CSS", "Vite", "HTML/CSS"]
        },
        {
            category: "Backend & Systems",
            icon: <Terminal className="w-8 h-8 text-slate-700" />,
            items: ["Node.js", "Python", "FastAPI", "Supabase", "Firebase"]
        },
        {
            category: "AI & Machine Learning",
            icon: <Brain className="w-8 h-8 text-purple-600" />,
            items: ["LLMs (Gemini, LLaMA)", "TensorFlow Lite", "AI Agents", "LangChain"]
        },
        {
            category: "Database",
            icon: <Database className="w-8 h-8 text-emerald-500" />,
            items: ["PostgreSQL", "MongoDB", "Hive (Local)", "Firestore"]
        },
        {
            category: "Tools & DevOps",
            icon: <Code2 className="w-8 h-8 text-orange-500" />,
            items: ["Git/GitHub", "Docker", "VS Code", "CI/CD"]
        }
    ];

    return (
        <section className="py-20 px-6 bg-white">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16 space-y-4"
                >
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900">Technical Expertise</h2>
                    <p className="text-xl text-slate-500 max-w-2xl mx-auto">
                        A comprehensive toolkit for building scalable, intelligent, and cross-platform solutions.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-8 bg-slate-50 rounded-3xl border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all hover:-translate-y-1 group"
                        >
                            <div className="mb-6 bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                                {skill.icon}
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-4">{skill.category}</h3>
                            <div className="flex flex-wrap gap-2">
                                {skill.items.map((item, i) => (
                                    <span key={i} className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 font-medium">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
