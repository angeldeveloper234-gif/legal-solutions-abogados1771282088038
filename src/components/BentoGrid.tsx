import { motion } from "framer-motion";
import { Gauge, Shield, Layout, Smartphone, Gem, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
    {
        title: "Eficiencia Determinista",
        description: "Algoritmos optimizados para reducir el tiempo de procesamiento en un 40%.",
        header: <div className="flex flex-1 w-full h-full min-h-[8rem] rounded-2xl bg-gradient-to-br from-primary/10 via-black to-black border border-white/5 overflow-hidden relative">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(212,175,55,0.1),transparent)]" />
        </div>,
        icon: <Zap className="h-5 w-5 text-primary" />,
        className: "md:col-span-2",
    },
    {
        title: "Integridad Total",
        description: "Garantía de seguridad en cada nodo de su arquitectura.",
        header: <div className="flex flex-1 w-full h-full min-h-[8rem] rounded-2xl bg-gradient-to-br from-black to-neutral-900 border border-white/5" />,
        icon: <Shield className="h-5 w-5 text-primary" />,
        className: "md:col-span-1",
    },
    {
        title: "Omnicanalidad",
        description: "Presencia impecable y fluida en alta definición.",
        header: <div className="flex flex-1 w-full h-full min-h-[8rem] rounded-2xl bg-gradient-to-br from-black to-neutral-900 border border-white/5" />,
        icon: <Smartphone className="h-5 w-5 text-primary" />,
        className: "md:col-span-1",
    },
    {
        title: "Modularidad de Lujo",
        description: "Componentes desacoplados diseñados para el escalado infinito.",
        header: <div className="flex flex-1 w-full h-full min-h-[8rem] rounded-2xl bg-gradient-to-br from-primary/20 via-black to-black border border-white/5 relative">
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary/5 to-transparent" />
        </div>,
        icon: <Layout className="h-5 w-5 text-primary" />,
        className: "md:col-span-2",
    },
];

export function BentoGrid() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto py-10">
            {items.map((item, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className={cn(
                        "group/bento relative rounded-3xl p-6 bg-card/40 backdrop-blur-sm border border-white/5 hover:border-primary/20 transition-all duration-500 overflow-hidden flex flex-col justify-between space-y-6",
                        item.className
                    )}
                >
                    {item.header}
                    <div className="relative z-10">
                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4 border border-white/10 group-hover/bento:text-primary transition-colors">
                            {item.icon}
                        </div>
                        <div className="font-display text-xl text-white mb-2 tracking-wide uppercase">
                            {item.title}
                        </div>
                        <div className="font-sans text-zinc-500 text-sm font-light leading-relaxed">
                            {item.description}
                        </div>
                    </div>
                    {/* Hover Effect Light */}
                    <div className="absolute inset-0 bg-primary/0 group-hover/bento:bg-primary/[0.02] transition-colors duration-500 pointer-events-none" />
                </motion.div>
            ))}
        </div>
    );
}
