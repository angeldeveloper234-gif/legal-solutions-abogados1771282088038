import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { config } from "@/config";

export function Hero() {
    const { dynamicContent } = config;
    const { city } = dynamicContent;

    return (
        <section className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden bg-background">
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"
                    alt="Legal Office"
                    className="w-full h-full object-cover opacity-20 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-7xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                        className="mb-8"
                    >
                        <div className="flex items-center gap-4 mb-10 overflow-hidden">
                            <div className="h-[1px] w-12 bg-primary"></div>
                            <p className="text-primary font-sans text-xs tracking-[0.4em] uppercase font-bold whitespace-nowrap">
                                Legal Solutions MX
                            </p>
                        </div>

                        <div className="font-display font-medium leading-[0.95] mb-12">
                            <h1 className="flex flex-col gap-2">
                                <span className="block text-white text-4xl md:text-7xl tracking-tighter uppercase font-extrabold leading-[1.1] mb-4">
                                    Soluciones Legales Integrales en {city}
                                </span>
                            </h1>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 1, delay: 0.3 }}
                            className="max-w-xl"
                        >
                            <p className="text-xl md:text-2xl text-zinc-400 font-sans font-light leading-relaxed border-l-2 border-primary/30 pl-8">
                                Experiencia, Confianza y Resultados. Protegemos sus intereses con integridad e innovación.
                            </p>

                            <div className="mt-8 flex items-center gap-3 text-zinc-500 font-sans text-sm tracking-wide">
                                <MapPin size={16} className="text-primary" />
                                <span>{dynamicContent.localAnchor}</span>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="flex flex-col sm:flex-row gap-8 items-start lg:justify-end"
                        >
                            <div className="flex flex-col gap-4 w-full sm:w-auto">
                                <Button
                                    size="lg"
                                    className="bg-primary hover:bg-accent text-black rounded-none px-12 py-8 text-sm tracking-widest uppercase font-bold shadow-[0_20px_40px_-15px_rgba(212,175,55,0.3)] group transition-all duration-500 relative overflow-hidden w-full sm:w-auto"
                                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                                >
                                    <span className="relative z-10 flex items-center justify-center">
                                        Agendar Asesoría Ahora
                                        <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                                    </span>
                                </Button>
                                
                                <Button
                                    variant="ghost"
                                    className="text-zinc-400 hover:text-white uppercase tracking-widest text-xs font-bold"
                                    onClick={() => document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' })}
                                >
                                    Ver Casos de Éxito
                                </Button>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}