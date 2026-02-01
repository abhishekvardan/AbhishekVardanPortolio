import { motion } from 'framer-motion';
import { User, GraduationCap, School, BookOpen } from 'lucide-react';

export const BioSection = () => {
    return (
        <section className="min-h-screen flex flex-col items-center justify-center relative px-6 py-20 bg-slate-50 border-b border-slate-200">
            <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Personal Details Card */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100"
                >
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                            <User className="w-8 h-8" />
                        </div>
                        <div>
                            <h2 className="text-3xl font-display font-bold text-slate-900">Botta Abhishek Vardan</h2>
                            <p className="text-slate-500 font-medium">Full Stack Developer & AI Enthusiast</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex justify-between items-center p-4 bg-slate-50 rounded-xl">
                            <span className="text-slate-500">Age</span>
                            <span className="font-semibold text-slate-900">20 Years Old</span>
                        </div>
                        <div className="flex justify-between items-center p-4 bg-slate-50 rounded-xl">
                            <span className="text-slate-500">Gender</span>
                            <span className="font-semibold text-slate-900">Male</span>
                        </div>
                        <div className="flex justify-between items-center p-4 bg-slate-50 rounded-xl">
                            <span className="text-slate-500">Location</span>
                            <span className="font-semibold text-slate-900">Hyderabad, India</span>
                        </div>
                    </div>
                </motion.div>

                {/* Education Timeline */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="space-y-8 relative"
                >
                    <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-200" />

                    {/* Education Item 1 */}
                    <div className="relative flex gap-6">
                        <div className="relative z-10 w-16 h-16 shrink-0 bg-white rounded-2xl shadow-md border border-slate-100 flex items-center justify-center text-purple-600">
                            <GraduationCap className="w-8 h-8" />
                        </div>
                        <div className="py-2">
                            <h3 className="text-xl font-bold text-slate-900">BE Computer Science</h3>
                            <p className="text-blue-600 font-medium">Keshav Memorial Engineering College</p>
                            <p className="text-slate-500 text-sm mt-1">Current</p>
                        </div>
                    </div>

                    {/* Education Item 2 */}
                    <div className="relative flex gap-6">
                        <div className="relative z-10 w-16 h-16 shrink-0 bg-white rounded-2xl shadow-md border border-slate-100 flex items-center justify-center text-indigo-600">
                            <BookOpen className="w-8 h-8" />
                        </div>
                        <div className="py-2">
                            <h3 className="text-xl font-bold text-slate-900">Intermediate</h3>
                            <p className="text-indigo-600 font-medium">Excellencia Junior College</p>
                            <p className="text-slate-500 text-sm mt-1">Completed</p>
                        </div>
                    </div>

                    {/* Education Item 3 */}
                    <div className="relative flex gap-6">
                        <div className="relative z-10 w-16 h-16 shrink-0 bg-white rounded-2xl shadow-md border border-slate-100 flex items-center justify-center text-emerald-600">
                            <School className="w-8 h-8" />
                        </div>
                        <div className="py-2">
                            <h3 className="text-xl font-bold text-slate-900">Schooling</h3>
                            <p className="text-emerald-600 font-medium">Kendriya Vidyalaya Gachibowli</p>
                            <p className="text-slate-500 text-sm mt-1">Completed</p>
                        </div>
                    </div>

                </motion.div>
            </div>
        </section>
    );
};
