import { motion } from "framer-motion";
import { MessageSquare, Calendar, ShieldCheck, Zap, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { config } from "@/config";

const capabilities = [
    {
        icon: <Zap className="w-6 h-6" />,
        title: "Diagnóstico Inmediato",
        desc: "Determine la viabilidad estratégica de su caso o consulta en menos de 60 segundos.",
        color: "from-primary/20 to-transparent"
    },
    {
        icon: <Calendar className="w-6 h-6" />,
        title: "Gestión de Agenda",
        desc: "Sincronice reuniones estratégicas directamente con nuestros consultores senior.",
        color: "from-primary/20 to-transparent"
    },
    {
        icon: <ShieldCheck className="w-6 h-6" />,
        title: "Privacidad Blindada",
        desc: "Procesamiento de datos bajo estándares de seguridad corporativa y confidencialidad total.",
        color: "from-primary/20 to-transparent"
    }
];

export function AIAgent() {
    const { ui } = config.chatbot;

    return (
        <section className="py-24 bg-background relative overflow-hidden border-t border-white/5">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                    {/* Left Side: Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-[1px] bg-primary"></div>
                            <span className="text-primary font-sans text-xs tracking-[0.4em] uppercase font-bold">
                                Inteligencia de Vanguardia
                            </span>
                        </div>

                        <h2 className="text-4xl md:text-6xl font-display text-white mb-8 leading-[1.1] tracking-tight">
                            Su <span className="gold-text-gradient italic">Asistente Elite</span> disponible sin interrupciones.
                        </h2>

                        <p className="text-xl text-zinc-400 font-sans font-light leading-relaxed mb-12 max-w-xl">
                            Hemos integrado una unidad de Inteligencia Artificial avanzada diseñada para actuar como el primer punto de contacto de alta fidelidad.
                            Garantizamos respuestas magistrales y gestión operativa en tiempo real.
                        </p>

                        <div className="grid gap-6 mb-12">
                            {capabilities.map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex items-start gap-6 p-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-primary/20 transition-all duration-500 group"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 group-hover:bg-primary transition-colors group-hover:text-black duration-500">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-white font-display text-lg mb-2 uppercase tracking-wide group-hover:text-primary transition-colors">{item.title}</h3>
                                        <p className="text-zinc-500 text-sm font-sans font-light leading-relaxed">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <Button
                            size="lg"
                            className="bg-primary hover:bg-accent text-black rounded-none px-10 py-8 text-xs tracking-[0.2em] font-bold uppercase transition-all duration-500 shadow-[0_20px_40px_-15px_rgba(212,175,55,0.3)] group"
                            onClick={() => {
                                // This assumes LegalBotWidget provides a way to open or we just rely on the user clicking the floating bubble
                                // For now, we can scroll to the bottom or trigger a custom event
                                const chatPulse = document.querySelector('.fixed.bottom-6.right-6');
                                chatPulse?.scrollIntoView({ behavior: 'smooth' });
                            }}
                        >
                            <span className="flex items-center gap-3">
                                Iniciar Consulta Digital
                                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </span>
                        </Button>
                    </motion.div>

                    {/* Right Side: Visual Mockup */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="relative"
                    >
                        <div className="relative z-10 rounded-[3rem] border border-white/10 bg-black/40 backdrop-blur-2xl p-8 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)]">
                            <div className="flex items-center gap-4 mb-8">
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${ui.gradient} flex items-center justify-center border border-white/10`}>
                                    <MessageSquare size={28} className="text-black" />
                                </div>
                                <div>
                                    <div className="text-white font-display text-xl uppercase tracking-widest">{ui.title}</div>
                                    <div className="text-emerald-500 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                        Analista Senior Activo
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6 mb-8">
                                <div className="p-4 rounded-2xl rounded-tl-sm bg-white/5 border border-white/5 text-zinc-300 text-sm font-light">
                                    "Buenos días. Puedo analizar su caso legal en segundos o agendar una cita con un abogado especializado. ¿En qué área puedo asistirle?"
                                </div>
                                <div className="p-4 rounded-2xl rounded-tr-sm bg-primary/10 border border-primary/20 text-primary text-sm font-medium ml-12 text-right">
                                    "¿Es posible recuperar activos de una herencia internacional?"
                                </div>
                                <div className="p-4 rounded-2xl rounded-tl-sm bg-white/5 border border-white/5 text-zinc-300 text-sm font-light">
                                    "Entiendo. Para casos internacionales, realizamos un triage que evalúa jurisdicciones. Si lo desea, puedo verificar los requisitos básicos ahora."
                                </div>
                            </div>

                            <div className="p-4 rounded-2xl bg-black border border-white/10 flex justify-between items-center">
                                <span className="text-zinc-600 text-xs">Escriba su consulta...</span>
                                <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${ui.gradient} flex items-center justify-center`}>
                                    <Zap size={18} className="text-black" />
                                </div>
                            </div>
                        </div>

                        {/* Floating Badges */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-10 -right-10 bg-card border border-primary/30 p-4 rounded-2xl shadow-2xl z-20"
                        >
                            <p className="text-primary font-bold text-[10px] uppercase tracking-widest">Respuesta Promedio</p>
                            <p className="text-white font-display text-2xl">0.8s</p>
                        </motion.div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
