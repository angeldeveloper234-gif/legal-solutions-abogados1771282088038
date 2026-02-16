import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";

const faqs = [
    {
        q: "¿Cuál es el tiempo promedio de implementación?",
        a: "Nuestras auditorías iniciales se completan en 72 horas hábiles. La implementación de procesos de IA estratégica suele tomar entre 2 a 4 semanas, dependiendo de la magnitud operativa.",
    },
    {
        q: "¿La consultoría es 100% personalizada?",
        a: "Cada negocio es único. No utilizamos plantillas genéricas; cada estrategia es diseñada desde cero basándonos en la arquitectura de datos específica de su empresa.",
    },
    {
        q: "¿Cómo garantizan el retorno de inversión?",
        a: "Establecemos KPIs claros desde el día 1. Realizamos un seguimiento semanal del impacto en eficiencia y reducción de costes operativos para asegurar que el ROI sea tangible.",
    },
];

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="faq" className="py-24 bg-background text-white px-6 relative border-t border-white/5">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(212,175,55,0.02),transparent)]" />

            <div className="container mx-auto max-w-4xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <p className="text-primary font-sans text-xs tracking-[0.4em] uppercase font-bold mb-4">
                        Soporte Estratégico
                    </p>
                    <h2 className="text-4xl md:text-6xl font-display mb-6 tracking-tight">
                        Resolviendo sus <span className="text-primary italic">Dudas</span>
                    </h2>
                </motion.div>

                <div className="grid gap-6">
                    {faqs.map((faq, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group rounded-[2rem] overflow-hidden bg-card/40 border border-white/5 hover:border-primary/20 transition-all duration-500"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="flex items-center justify-between w-full p-8 text-left transition-colors"
                            >
                                <div className="flex items-center gap-6">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-primary border border-white/10 group-hover:bg-primary/10 transition-colors">
                                        <HelpCircle size={20} />
                                    </div>
                                    <span className="text-xl font-display font-medium tracking-wide group-hover:text-primary transition-colors">{faq.q}</span>
                                </div>
                                <div className="p-2 rounded-full border border-white/10 text-zinc-500 group-hover:text-primary group-hover:border-primary/30 transition-all">
                                    {openIndex === i ? <Minus size={18} /> : <Plus size={18} />}
                                </div>
                            </button>

                            <AnimatePresence>
                                {openIndex === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                        className="overflow-hidden"
                                    >
                                        <div className="p-8 pt-0 ml-16 text-zinc-500 font-sans font-light leading-relaxed text-lg border-l border-primary/20">
                                            {faq.a}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
