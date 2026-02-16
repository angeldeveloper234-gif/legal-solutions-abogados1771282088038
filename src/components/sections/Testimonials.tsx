import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { config } from "@/config";
import { cn } from "@/lib/utils";

export function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0); // -1 for left, 1 for right
    const testimonials = config.testimonials;

    const slideVariants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 500 : -500,
            opacity: 0,
            scale: 0.9
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
            scale: 1
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? 500 : -500,
            opacity: 0,
            scale: 0.9
        })
    };

    const nextStep = useCallback(() => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, [testimonials.length]);

    const prevStep = useCallback(() => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    }, [testimonials.length]);

    // Auto-play
    useEffect(() => {
        const timer = setInterval(nextStep, 8000);
        return () => clearInterval(timer);
    }, [nextStep]);

    return (
        <section id="testimonials" className="py-24 bg-background text-white px-6 relative border-t border-white/5 overflow-hidden">
            {/* Background Decorative Gradient */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <div className="flex justify-center items-center gap-4 mb-6">
                        <div className="w-8 h-[1px] bg-primary/50"></div>
                        <p className="text-primary font-sans text-[10px] tracking-[0.5em] uppercase font-bold">
                            Excelencia Comprobada
                        </p>
                        <div className="w-8 h-[1px] bg-primary/50"></div>
                    </div>
                    <h2 className="text-4xl md:text-7xl font-display mb-6 tracking-tight leading-[1.1]">
                        Confianza que <span className="gold-text-gradient italic">Trasciende</span>
                    </h2>
                </motion.div>

                <div className="relative max-w-5xl mx-auto min-h-[500px] md:min-h-[400px] flex items-center">
                    {/* Navigation Buttons */}
                    <div className="absolute -left-4 md:-left-20 top-1/2 -translate-y-1/2 z-20 hidden sm:block">
                        <button
                            onClick={prevStep}
                            className="p-4 rounded-full border border-white/5 bg-white/[0.02] hover:bg-primary hover:text-black transition-all duration-500 group"
                        >
                            <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                        </button>
                    </div>

                    <div className="absolute -right-4 md:-right-20 top-1/2 -translate-y-1/2 z-20 hidden sm:block">
                        <button
                            onClick={nextStep}
                            className="p-4 rounded-full border border-white/5 bg-white/[0.02] hover:bg-primary hover:text-black transition-all duration-500 group"
                        >
                            <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    <div className="w-full relative flex justify-center h-full">
                        <AnimatePresence initial={false} custom={direction} mode="wait">
                            <motion.div
                                key={currentIndex}
                                custom={direction}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{
                                    x: { type: "spring", stiffness: 300, damping: 30 },
                                    opacity: { duration: 0.4 },
                                    scale: { duration: 0.4 }
                                }}
                                className="w-full"
                            >
                                <div className="glass-panel p-10 md:p-20 rounded-[3rem] border border-white/10 relative overflow-hidden group">
                                    {/* Big Quote Background */}
                                    <div className="absolute top-10 right-10 text-primary/5 group-hover:text-primary/10 transition-colors duration-700">
                                        <Quote size={150} strokeWidth={1} />
                                    </div>

                                    <div className="relative z-10">
                                        <div className="flex gap-2 mb-10 text-primary">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} size={18} fill="currentColor" className="drop-shadow-[0_0_8px_rgba(212,175,55,0.3)]" />
                                            ))}
                                        </div>

                                        <p className="text-2xl md:text-3xl lg:text-4xl text-white font-display font-light mb-12 leading-snug italic max-w-4xl">
                                            "{testimonials[currentIndex].text}"
                                        </p>

                                        <div className="flex items-center gap-6">
                                            <div className="flex flex-col">
                                                <div className="font-display text-2xl text-white uppercase tracking-widest leading-none mb-2">
                                                    {testimonials[currentIndex].name}
                                                </div>
                                                <div className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold">
                                                    {testimonials[currentIndex].role}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-10 flex flex-wrap gap-3">
                                            {testimonials[currentIndex].tags.map((tag, idx) => (
                                                <span key={idx} className="text-[9px] uppercase tracking-[0.2em] font-bold px-4 py-2 bg-primary/10 rounded-full text-primary border border-primary/20">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>

                {/* Indicators */}
                <div className="flex justify-center gap-3 mt-16">
                    {testimonials.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => {
                                setDirection(i > currentIndex ? 1 : -1);
                                setCurrentIndex(i);
                            }}
                            className={cn(
                                "h-1 transition-all duration-700 rounded-full",
                                currentIndex === i ? "w-12 bg-primary" : "w-3 bg-white/10"
                            )}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
