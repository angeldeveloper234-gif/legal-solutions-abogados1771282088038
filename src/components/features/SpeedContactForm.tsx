import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, CheckCircle2, ArrowRight, Calendar, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { config } from "@/config";
import { trackEvent } from "@/lib/analytics";
import { getTrafficSource } from "@/lib/traffic";
import { useUser } from "@/context/UserContext";

const formSchema = z.object({
    name: z.string().min(2, "El nombre es requerido"),
    email: z.string().email("Email inválido"),
    phone: z.string().min(9, "El teléfono es requerido"),
    reason: z.enum(["legal_defense", "consultation", "corporate", "other"], {
        errorMap: () => ({ message: "Por favor seleccione un área" })
    }),
    urgency: z.enum(["immediate", "soon", "planning"]),
    budget: z.enum(["standard", "premium", "corporate_retainer"]),
});

type FormData = z.infer<typeof formSchema>;

export function SpeedContactForm() {
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const { clientId } = useUser();

    const {
        register,
        handleSubmit,
        trigger,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(formSchema),
        mode: "onChange",
    });

    const nextStep = async () => {
        let isValid = false;
        if (step === 1) isValid = await trigger(["reason", "urgency"]);
        if (step === 2) isValid = await trigger(["budget"]);

        if (isValid) setStep((s) => s + 1);
    };

    const onSubmit = async (data: FormData) => {
        setIsSubmitting(true);
        try {
            const webhookUrl = config.contactFormWebhook;
            const trafficSource = getTrafficSource();

            if (webhookUrl) {
                await fetch(webhookUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        ...data,
                        source: 'best_template_base',
                        timestamp: new Date().toISOString(),
                        metadata: {
                            traffic_source: trafficSource,
                            clientId
                        }
                    })
                });
            } else {
                await new Promise((resolve) => setTimeout(resolve, 2000));
            }
        } catch (error) {
            console.error("Submission error:", error);
        }

        setIsSubmitting(false);
        setIsSuccess(true);
    };

    if (isSuccess) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center p-12 bg-card border border-primary/20 rounded-[2.5rem] text-center shadow-[0_20px_50px_rgba(212,175,55,0.1)]"
            >
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-8 border border-primary/20 scale-110">
                    <CheckCircle2 className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-3xl font-display font-bold text-white mb-4 uppercase tracking-tighter">
                    Acceso <span className="text-primary italic">Confirmado</span>
                </h3>
                <p className="text-zinc-500 font-sans font-light text-lg mb-10 max-w-sm">
                    Su perfil ha sido elevado a prioridad. Un consultor senior revisará su caso en los próximos 15 minutos.
                </p>

                <div className="flex flex-col gap-4 w-full max-w-xs">
                    <Button
                        className="bg-primary text-black hover:bg-accent rounded-none py-8 text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-lg"
                        onClick={() => window.open(config.bookingUrl, '_blank')}
                    >
                        Agendar Sesión de Estrategia
                    </Button>
                </div>
            </motion.div>
        );
    }

    return (
        <div className="w-full max-w-xl mx-auto bg-card/60 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_40px_80px_rgba(0,0,0,0.4)] border border-white/5 overflow-hidden">
            <div className="px-10 py-8 bg-white/5 border-b border-white/5">
                <div className="flex justify-between items-center mb-4">
                    <div className="flex flex-col">
                        <span className="text-primary font-sans text-[10px] tracking-[0.4em] uppercase font-bold mb-1">Paso {step} de 3</span>
                        <h3 className="text-lg font-display text-white tracking-widest uppercase">
                            Calificación <span className="text-primary italic">Elite</span>
                        </h3>
                    </div>
                    <Sparkles size={20} className="text-primary/40" />
                </div>
                <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                        animate={{ width: `${(step / 3) * 100}%` }}
                        className="h-full bg-primary"
                    />
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="p-10 space-y-8">
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -20, opacity: 0 }}
                            className="space-y-6"
                        >
                            <div className="space-y-3">
                                <label className="text-xs uppercase tracking-widest font-bold text-zinc-500 ml-1">
                                    Objetivo Estratégico
                                </label>
                                <select
                                    {...register("reason")}
                                    className="w-full p-4 rounded-xl border border-white/5 bg-black/40 text-white focus:border-primary/50 outline-none transition-all appearance-none cursor-pointer"
                                >
                                    <option value="" className="bg-zinc-900">Seleccione área de impacto...</option>
                                    <option value="legal_defense" className="bg-zinc-900">Optimización de Eficiencia</option>
                                    <option value="consultation" className="bg-zinc-900">Implementación de IA</option>
                                    <option value="corporate" className="bg-zinc-900">Escalado de Mercado</option>
                                    <option value="other" className="bg-zinc-900">Otro Desafío Elite</option>
                                </select>
                                {errors.reason && <p className="text-[10px] text-red-400 uppercase tracking-widest font-bold ml-1">{errors.reason.message}</p>}
                            </div>

                            <div className="space-y-3">
                                <label className="text-xs uppercase tracking-widest font-bold text-zinc-500 ml-1">
                                    Nivel de Prioridad
                                </label>
                                <div className="grid grid-cols-3 gap-3">
                                    {[
                                        { value: "immediate", label: "Crítica" },
                                        { value: "soon", label: "Alta" },
                                        { value: "planning", label: "Media" },
                                    ].map((opt) => (
                                        <label key={opt.value} className="cursor-pointer">
                                            <input type="radio" value={opt.value} {...register("urgency")} className="peer sr-only" />
                                            <div className="py-4 text-center text-[10px] uppercase font-bold tracking-widest rounded-xl border border-white/5 bg-black/20 text-zinc-600 peer-checked:bg-primary/10 peer-checked:border-primary/50 peer-checked:text-primary transition-all hover:bg-white/5">
                                                {opt.label}
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -20, opacity: 0 }}
                            className="space-y-6"
                        >
                            <div className="space-y-3">
                                <label className="text-xs uppercase tracking-widest font-bold text-zinc-500 ml-1">
                                    Capacidad de Inversión
                                </label>
                                <div className="grid grid-cols-1 gap-3">
                                    {[
                                        { val: "standard", label: "Crecimiento Digital (1.5k€ - 5k€)" },
                                        { val: "premium", label: "Transformación Elite (5k€ - 20k€)" },
                                        { val: "corporate_retainer", label: "Liderazgo Global (20k€+)" },
                                    ].map((opt) => (
                                        <label key={opt.val} className="cursor-pointer">
                                            <input type="radio" value={opt.val} {...register("budget")} className="peer sr-only" />
                                            <div className="p-5 text-left text-xs uppercase font-bold tracking-widest rounded-xl border border-white/5 bg-black/20 text-zinc-600 peer-checked:bg-primary/10 peer-checked:border-primary/50 peer-checked:text-primary transition-all hover:bg-white/5">
                                                {opt.label}
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -20, opacity: 0 }}
                            className="space-y-6"
                        >
                            <div className="space-y-3">
                                <label className="text-xs uppercase tracking-widest font-bold text-zinc-500 ml-1">Identidad Corporativa</label>
                                <input
                                    {...register("name")}
                                    className="w-full p-4 rounded-xl border border-white/5 bg-black/40 text-white focus:border-primary/50 outline-none"
                                    placeholder="Nombre Completo"
                                />
                            </div>
                            <div className="grid grid-cols-1 gap-6">
                                <div className="space-y-3">
                                    <label className="text-xs uppercase tracking-widest font-bold text-zinc-500 ml-1">Correo Electrónico</label>
                                    <input
                                        {...register("email")}
                                        className="w-full p-4 rounded-xl border border-white/5 bg-black/40 text-white focus:border-primary/50 outline-none"
                                        placeholder="corporativo@empresa.com"
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-xs uppercase tracking-widest font-bold text-zinc-500 ml-1">Contacto Directo</label>
                                    <input
                                        {...register("phone")}
                                        className="w-full p-4 rounded-xl border border-white/5 bg-black/40 text-white focus:border-primary/50 outline-none"
                                        placeholder="+34 000 000 000"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="pt-6 flex gap-4">
                    {step > 1 && (
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={() => setStep((s) => s - 1)}
                            className="text-zinc-500 hover:text-white uppercase tracking-widest text-[10px] font-bold"
                        >
                            Regresar
                        </Button>
                    )}

                    {step < 3 ? (
                        <Button
                            type="button"
                            onClick={nextStep}
                            className="ml-auto bg-primary text-black hover:bg-accent rounded-none px-10 py-6 text-[10px] uppercase font-bold tracking-widest"
                        >
                            Continuar <ArrowRight className="w-4 h-4 ml-3" />
                        </Button>
                    ) : (
                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="ml-auto bg-primary text-black hover:bg-accent rounded-none w-full py-8 text-[10px] uppercase font-bold tracking-widest shadow-[0_15px_30px_rgba(212,175,55,0.2)]"
                        >
                            {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Solicitar Auditoría Estratégica"}
                        </Button>
                    )}
                </div>
            </form>
        </div>
    );
}
