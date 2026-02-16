import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { label: "Áreas de Práctica", href: "#features" },
        { label: "Experiencia", href: "#testimonials" },
        { label: "Proceso", href: "#roadmap" },
        { label: "Contacto", href: "#contact" }
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-white/5">
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                <a href="#" className="flex items-center gap-2">
                    <span className="text-2xl font-display font-bold text-white tracking-widest uppercase">
                        LEGAL<span className="text-primary italic">SOLUTIONS</span>
                    </span>
                </a>

                <div className="hidden md:flex items-center gap-10">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-xs font-sans font-bold uppercase tracking-widest text-zinc-400 hover:text-primary transition-all duration-300 relative group"
                        >
                            {link.label}
                            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full"></span>
                        </a>
                    ))}
                    <div className="h-6 w-[1px] bg-white/10 mx-2"></div>
                    <Button
                        size="sm"
                        className="bg-primary text-black hover:bg-accent rounded-none px-6 text-xs uppercase tracking-widest font-extrabold"
                        onClick={() => {
                            const contactSection = document.getElementById('contact');
                            contactSection?.scrollIntoView({ behavior: 'smooth' });
                        }}
                    >
                        Consulta Inmediata
                    </Button>
                </div>

                <button
                    className="md:hidden text-white p-2"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden absolute top-20 left-0 right-0 bg-background border-b border-white/10 p-8 flex flex-col gap-6 shadow-2xl z-50 backdrop-blur-xl"
                >
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm font-bold uppercase tracking-widest text-zinc-400 hover:text-primary transition-colors"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.label}
                        </a>
                    ))}
                    <Button
                        className="w-full bg-primary text-black hover:bg-accent rounded-none font-bold uppercase tracking-widest py-6"
                        onClick={() => {
                            setIsOpen(false);
                            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                    >
                        Consulta Inmediata
                    </Button>
                </motion.div>
            )}
        </nav>
    );
}