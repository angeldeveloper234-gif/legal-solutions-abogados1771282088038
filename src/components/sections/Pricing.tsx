import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { config } from "@/config";

const plans = [
    {
        name: "Premium Entry",
        price: "1.500€",
        description: "Ideal para validación de procesos y auditoría inicial.",
        features: ["Auditoría Completa", "Hoja de Ruta 30 días", "Soporte Vía Chat"],
    },
    {
        name: "Elite Performance",
        price: "A Medida",
        featured: true,
        description: "Estrategia integral de escalado y optimización corporativa.",
        features: ["Implementación IA", "Consultoría Semanal", "Partner Tecnológico", "Optimización de Costos"],
    },
    {
        name: "Global Retainer",
        price: "2.500€",
        period: "/mes",
        description: "Seguridad y soporte estratégico permanente para su empresa.",
        features: ["Mantenimiento 24/7", "Actualizaciones de IA", "Informes de Performance"],
    },
];

export function Pricing() {
    return (
        <section id="pricing" className="py-24 bg-background text-white relative overflow-hidden border-t border-white/5">
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-20">
                    <p className="text-primary font-sans text-xs tracking-[0.4em] uppercase font-bold mb-4">
                        Inversión en Valor
                    </p>
                    <h2 className="text-4xl md:text-6xl font-display mb-6">
                        Planes <span className="text-primary italic">Exclusivos</span>
                    </h2>
                    <div className="w-24 h-[1px] bg-primary/30 mx-auto mb-4"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {plans.map((plan, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={`group relative p-10 rounded-3xl border flex flex-col transition-all duration-500 ${plan.featured
                                ? "bg-card border-primary/30 shadow-[0_20px_50px_rgba(212,175,55,0.1)] scale-105 z-10"
                                : "bg-card/40 border-white/5 hover:border-white/20"
                                }`}
                        >
                            {plan.featured && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-black text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest flex items-center gap-2">
                                    <Star size={10} fill="currentColor" /> Recomendado
                                </div>
                            )}

                            <h3 className="text-xl font-display mb-2 group-hover:text-primary transition-colors text-center">{plan.name}</h3>
                            <div className="flex items-baseline justify-center gap-1 mb-6 py-8 border-b border-white/5">
                                <span className="text-4xl md:text-5xl font-display font-bold gold-text-gradient">{plan.price}</span>
                                {plan.period && <span className="text-zinc-500 font-sans text-sm uppercase tracking-widest">{plan.period}</span>}
                            </div>

                            <p className="text-zinc-500 text-sm font-sans mb-8 leading-relaxed text-center">
                                {plan.description}
                            </p>

                            <ul className="space-y-4 mb-10 flex-1">
                                {plan.features.map((f, j) => (
                                    <li key={j} className="flex items-center gap-3 text-zinc-400 text-sm">
                                        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                                            <Check className="w-3 h-3 text-primary" />
                                        </div>
                                        {f}
                                    </li>
                                ))}
                            </ul>

                            <Button
                                className={`w-full rounded-none py-7 text-xs font-bold uppercase tracking-widest transition-all duration-500 ${plan.featured
                                    ? "bg-primary text-black hover:bg-accent"
                                    : "bg-white/5 text-white hover:bg-white/10"
                                    }`}
                                onClick={() => window.location.href = '#contact'}
                            >
                                Solicitar Propuesta
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
