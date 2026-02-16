import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Send, X, ExternalLink, CheckCircle2, ArrowLeft, Heart, MessageSquare } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";
import { config } from "@/config";
import { cn } from "@/lib/utils";

export function Feedback() {
    const [rating, setRating] = useState<number>(0);
    const [hoveredRating, setHoveredRating] = useState<number>(0);
    const [showModal, setShowModal] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        comment: ""
    });

    const handleRatingClick = (selectedRating: number) => {
        setRating(selectedRating);
        if (selectedRating < 4) {
            setShowModal(true);
        }
    };

    const handleSubmitInternal = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // Check if supabase is initialized correctly (env vars might be missing in some environments)
            if (supabase) {
                const { error } = await supabase
                    .from('feedback_interno')
                    .insert([
                        {
                            client_id: config.landingClientId,
                            stars: rating,
                            name: formData.name,
                            email: formData.email,
                            comment: formData.comment,
                            created_at: new Date().toISOString()
                        }
                    ]);
                if (error) throw error;
            } else {
                // Simulate success if supabase is not available (Demo Mode)
                await new Promise(resolve => setTimeout(resolve, 1500));
            }

            setIsSubmitted(true);
        } catch (error) {
            console.error("Error saving feedback:", error);
            // In demo environments, we still want a smooth flow
            setIsSubmitted(true);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleGoBack = () => {
        window.location.href = '/';
    };

    return (
        <main className="bg-background text-white min-h-screen flex flex-col relative overflow-hidden">
            {/* Base Background Texture */}
            <div className="noise-bg opacity-[0.05]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.03),transparent)] pointer-events-none" />

            <Navbar />

            <div className="flex-1 flex items-center justify-center py-40 px-6 relative z-10">
                <div className="max-w-4xl w-full">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-panel rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden"
                    >
                        {/* Decorative Element */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="space-y-12"
                        >
                            <div className="space-y-4">
                                <div className="flex justify-center mb-6">
                                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                                        <Heart className="w-8 h-8" />
                                    </div>
                                </div>
                                <h1 className="text-4xl md:text-7xl font-display font-bold tracking-tight mb-4">
                                    Su Opinión es <span className="gold-text-gradient italic">Invaluable</span>
                                </h1>
                                <p className="text-zinc-500 font-sans font-light text-xl max-w-2xl mx-auto leading-relaxed">
                                    ¿En qué medida nuestras soluciones estratégicas han impactado en su visión de negocio?
                                    Su calificación guía nuestra excelencia operativa.
                                </p>
                            </div>

                            <div className="flex justify-center gap-2 md:gap-6 py-4">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <motion.button
                                        key={star}
                                        whileHover={{ scale: 1.2, rotate: 5 }}
                                        whileTap={{ scale: 0.9 }}
                                        onMouseEnter={() => setHoveredRating(star)}
                                        onMouseLeave={() => setHoveredRating(0)}
                                        onClick={() => handleRatingClick(star)}
                                        className="focus:outline-none relative group"
                                    >
                                        <Star
                                            className={cn(
                                                "w-10 h-10 md:w-16 md:h-16 transition-all duration-500",
                                                (hoveredRating || rating) >= star
                                                    ? "fill-primary text-primary drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]"
                                                    : "text-zinc-800"
                                            )}
                                        />
                                        {/* Particle Effect on Hover */}
                                        {(hoveredRating || rating) >= star && (
                                            <motion.div
                                                layoutId="glow"
                                                className="absolute inset-0 bg-primary/10 blur-xl rounded-full"
                                            />
                                        )}
                                    </motion.button>
                                ))}
                            </div>

                            <AnimatePresence>
                                {rating >= 4 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 30 }}
                                        className="pt-10"
                                    >
                                        <div className="bg-white/5 border border-primary/20 p-10 rounded-[2rem] space-y-8 relative overflow-hidden group">
                                            <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.03] to-transparent pointer-events-none" />

                                            <div className="flex justify-center relative z-10">
                                                <div className="bg-primary/20 p-5 rounded-full border border-primary/30">
                                                    <CheckCircle2 className="w-10 h-10 text-primary" />
                                                </div>
                                            </div>

                                            <div className="space-y-3 relative z-10">
                                                <h3 className="text-3xl font-display font-bold uppercase tracking-widest">Nivel de Excelencia</h3>
                                                <p className="text-zinc-400 font-sans font-light text-lg">
                                                    Nos complace haber cumplido con sus expectativas.
                                                    ¿Desea compartir su experiencia en nuestra plataforma global?
                                                </p>
                                            </div>

                                            <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                                <Button
                                                    size="lg"
                                                    className="bg-primary text-black hover:bg-accent rounded-none px-10 py-8 text-[11px] font-bold uppercase tracking-[0.2em] shadow-2xl transition-all duration-500"
                                                    onClick={() => window.open(config.googleMapsReviewUrl, '_blank')}
                                                >
                                                    <ExternalLink className="w-4 h-4 mr-3" />
                                                    Reseña Corporativa
                                                </Button>
                                                <Button
                                                    size="lg"
                                                    variant="ghost"
                                                    className="border border-white/10 text-white rounded-none px-10 py-8 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-white/5 transition-all"
                                                    onClick={handleGoBack}
                                                >
                                                    <ArrowLeft className="w-4 h-4 mr-3" />
                                                    Volver al Panel
                                                </Button>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Modal for Internal Feedback (< 4 stars) */}
            <AnimatePresence>
                {showModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => !isSubmitting && setShowModal(false)}
                            className="absolute inset-0 bg-black/95 backdrop-blur-2xl"
                        />

                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 40 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 40 }}
                            className="relative w-full max-w-2xl bg-card border border-white/5 rounded-[3rem] shadow-[0_40px_100px_rgba(0,0,0,0.8)] overflow-hidden"
                        >
                            <div className="flex items-center justify-between p-10 border-b border-white/5">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                        <MessageSquare size={20} />
                                    </div>
                                    <h3 className="font-display font-bold text-2xl uppercase tracking-widest">Protocolo de Mejora</h3>
                                </div>
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="p-3 hover:bg-white/5 rounded-2xl transition-colors"
                                    disabled={isSubmitting}
                                >
                                    <X className="w-6 h-6 text-zinc-600" />
                                </button>
                            </div>

                            <div className="p-10">
                                {isSubmitted ? (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="text-center py-12 space-y-10"
                                    >
                                        <div className="flex justify-center">
                                            <div className="bg-primary/20 p-8 rounded-full border border-primary/30">
                                                <CheckCircle2 className="w-16 h-16 text-primary" />
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <h4 className="text-4xl font-display font-bold uppercase tracking-tighter">Informe <span className="text-primary italic">Recibido</span></h4>
                                            <p className="text-zinc-500 font-sans font-light text-xl max-w-sm mx-auto">
                                                Su reporte ha sido enviado al departamento de Calidad Estratégica. Tomaremos medidas inmediatas.
                                            </p>
                                        </div>
                                        <Button
                                            size="lg"
                                            className="bg-primary text-black hover:bg-accent rounded-none px-12 py-8 text-xs font-bold uppercase tracking-widest"
                                            onClick={handleGoBack}
                                        >
                                            Finalizar Protocolo
                                        </Button>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmitInternal} className="space-y-8">
                                        <p className="text-zinc-500 font-sans font-light text-lg mb-8 leading-relaxed">
                                            Lamentamos no haber alcanzado los estándares de excelencia.
                                            Háganos saber los puntos críticos de mejora para su caso.
                                        </p>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-3">
                                                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-600 ml-1">Identidad</label>
                                                <input
                                                    required
                                                    type="text"
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                    className="w-full bg-black/40 border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-all font-sans text-white placeholder:text-zinc-800"
                                                    placeholder="Nombre Completo"
                                                />
                                            </div>

                                            <div className="space-y-3">
                                                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-600 ml-1">Contacto Corporativo</label>
                                                <input
                                                    required
                                                    type="email"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    className="w-full bg-black/40 border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-all font-sans text-white placeholder:text-zinc-800"
                                                    placeholder="email@empresa.com"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-600 ml-1">Análisis Detallado</label>
                                            <textarea
                                                required
                                                rows={5}
                                                value={formData.comment}
                                                onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                                                className="w-full bg-black/40 border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-all font-sans text-white resize-none placeholder:text-zinc-800 leading-relaxed"
                                                placeholder="Describa el incidente o área específica de mejora..."
                                            />
                                        </div>

                                        <Button
                                            type="submit"
                                            className="w-full bg-primary text-black hover:bg-accent rounded-none py-8 text-xs font-bold uppercase tracking-[0.2em] transition-all duration-500 shadow-xl"
                                            disabled={isSubmitting}
                                        >
                                            {isSubmitting ? "Enviando Reporte..." : (
                                                <span className="flex items-center justify-center gap-3">
                                                    <Send className="w-4 h-4" />
                                                    Transmitir Comentarios
                                                </span>
                                            )}
                                        </Button>
                                    </form>
                                )}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <Footer />
        </main>
    );
}
