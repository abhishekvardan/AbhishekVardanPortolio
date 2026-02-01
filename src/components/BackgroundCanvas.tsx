import { motion, AnimatePresence } from 'framer-motion';

interface BackgroundCanvasProps {
    activeColor: string;
    activeImage?: string | null;
}

export const BackgroundCanvas = ({ activeColor, activeImage }: BackgroundCanvasProps) => {
    return (
        <div className="fixed inset-0 -z-50 overflow-hidden bg-slate-50">
            <AnimatePresence mode='popLayout'>
                {activeImage ? (
                    <motion.div
                        key={activeImage}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }} // Full opacity
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.2, ease: "easeInOut" }}
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                        style={{
                            backgroundImage: `url(${activeImage})`,
                        }}
                    >
                        {/* Minimal overlay, just to blend bottom edge slightly */}
                        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-50 to-transparent" />
                    </motion.div>
                ) : (
                    <motion.div
                        key={activeColor}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        className="absolute inset-0"
                        style={{
                            background: `radial-gradient(circle at 50% 50%, ${activeColor}20 0%, transparent 70%)`,
                        }}
                    >
                        <div className="absolute inset-0 bg-white/60" />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Secondary decorative elements */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
    );
};
