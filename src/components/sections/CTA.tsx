import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTA() {
    return (
        <section className="py-32 bg-background text-white relative overflow-hidden border-t border-white/5">
            <div className="absolute inset-0 bg-primary/5 blur-[120px] rounded-full scale-150 pointer-events-none -translate-y-1/2" />

            <div className="container mx-auto px-6 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-10"
                >
                    <Sparkles size={14} className="text-primary" />
                    <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-400">Cupos Limitados de Auditoría</span>
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-5xl md:text-8xl font-display mb-10 leading-none"
                >
                    Defina el <span className="text-primary italic">Futuro</span> <br /> de su Negocio hoy
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-xl text-zinc-500 mb-16 max-w-2xl mx-auto font-sans font-light"
                >
                    Integre soluciones de inteligencia estratégica que coloquen a su empresa años por delante de la competencia.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    <Button
                        size="lg"
                        className="h-20 px-16 text-xs uppercase tracking-[0.3em] font-extrabold rounded-none bg-primary text-black hover:bg-accent shadow-[0_20px_50px_rgba(212,175,55,0.2)]"
                        onClick={() => window.location.href = '#contact'}
                    >
                        Comenzar Transformación <ArrowRight className="ml-4 w-5 h-5" />
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
