import { SpeedContactForm } from "@/components/features/SpeedContactForm";
import { config } from "@/config";
import { MapPin, Phone, Mail } from "lucide-react";

export function Contact() {
    const { contact } = config.dynamicContent;

    return (
        <section id="contact" className="py-24 bg-background relative overflow-hidden border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <p className="text-primary font-sans text-xs tracking-[0.4em] uppercase font-bold mb-4">
                        Contacto Directo
                    </p>
                    <h2 className="text-4xl md:text-6xl font-display text-white">
                        Inicie su <span className="text-primary italic">Defensa</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Left: Contact Info & Map */}
                    <div className="space-y-8">
                        <div className="bg-card/40 border border-white/5 p-8 rounded-3xl space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                    <MapPin className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <h4 className="text-white font-display text-lg mb-1">Ubicación</h4>
                                    <p className="text-zinc-400 font-light">{contact.address}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                    <Phone className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <h4 className="text-white font-display text-lg mb-1">Teléfono</h4>
                                    <p className="text-zinc-400 font-light">{contact.phone}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                    <Mail className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <h4 className="text-white font-display text-lg mb-1">Email</h4>
                                    <p className="text-zinc-400 font-light">{contact.email}</p>
                                </div>
                            </div>
                        </div>

                        <div className="h-[300px] w-full rounded-3xl overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-500">
                            <iframe 
                                src={contact.mapUrl} 
                                width="100%" 
                                height="100%" 
                                style={{ border: 0 }} 
                                allowFullScreen 
                                loading="lazy" 
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                    </div>

                    {/* Right: Speed Form */}
                    <div>
                        <SpeedContactForm />
                    </div>
                </div>
            </div>
        </section>
    );
}