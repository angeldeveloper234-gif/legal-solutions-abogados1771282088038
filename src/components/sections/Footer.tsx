import { Twitter, Instagram, Linkedin, Send } from "lucide-react";
import { useLocation } from "react-router-dom";

export function Footer() {
    const location = useLocation();
    const isHome = location.pathname === "/";

    return (
        <footer className="bg-background text-white pt-32 pb-16 border-t border-white/5 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
                    <div className="md:col-span-5">
                        <a href="/" className="text-3xl font-display font-bold text-white mb-8 inline-block tracking-widest uppercase">
                            ELITE<span className="text-primary italic">.</span>
                        </a>
                        <p className="text-zinc-500 max-w-sm mb-10 leading-relaxed font-sans font-light text-lg">
                            Elevando los estándares de consultoría estratégica mediante el uso vanguardista de la Inteligencia Artificial.
                        </p>
                        <div className="flex gap-6">
                            <a href="#" className="text-zinc-500 hover:text-primary transition-all duration-300"><Twitter size={20} /></a>
                            <a href="#" className="text-zinc-500 hover:text-primary transition-all duration-300"><Linkedin size={20} /></a>
                            <a href="#" className="text-zinc-500 hover:text-primary transition-all duration-300"><Instagram size={20} /></a>
                        </div>
                    </div>

                    <div className="md:col-span-3">
                        <h4 className="font-display text-lg mb-8 text-white uppercase tracking-widest">Navegación</h4>
                        <ul className="space-y-4 text-zinc-500 font-sans text-sm uppercase tracking-widest font-bold">
                            <li><a href={isHome ? "#features" : "/#features"} className="hover:text-primary transition-colors">Servicios de Élite</a></li>
                            <li><a href={isHome ? "#testimonials" : "/#testimonials"} className="hover:text-primary transition-colors">Casos de Éxito</a></li>
                            <li><a href={isHome ? "#pricing" : "/#pricing"} className="hover:text-primary transition-colors">Inversión</a></li>
                            <li><a href={isHome ? "#contact" : "/#contact"} className="hover:text-primary transition-colors">Contacto Directo</a></li>
                        </ul>
                    </div>

                    <div className="md:col-span-4">
                        <h4 className="font-display text-lg mb-8 text-white uppercase tracking-widest">Newsletter Elite</h4>
                        <p className="text-zinc-500 text-sm mb-8 leading-relaxed font-sans font-light">Acceda a insights exclusivos y reportes de mercado directo en su bandeja de entrada.</p>
                        <div className="flex gap-0 border-b border-primary/30 pb-2 group focus-within:border-primary transition-all duration-500">
                            <input
                                type="email"
                                placeholder="Tu correo corporativo"
                                className="bg-transparent border-none px-0 py-2 w-full focus:outline-none text-white text-sm placeholder:text-zinc-700 font-sans"
                            />
                            <button className="text-primary hover:text-white transition-colors p-2">
                                <Send size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="pt-12 border-t border-white/5 flex flex-col md:group-row justify-between items-center gap-8 text-zinc-600 text-[10px] uppercase tracking-[0.3em] font-bold">
                    <p>© {new Date().getFullYear()} ELITE CONSULTING GROUP. TODOS LOS DERECHOS RESERVADOS.</p>
                    <div className="flex gap-10">
                        <a href="#" className="hover:text-primary transition-colors">PRIVACY POLICY</a>
                        <a href="#" className="hover:text-white transition-colors">LEGAL NOTICE</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
