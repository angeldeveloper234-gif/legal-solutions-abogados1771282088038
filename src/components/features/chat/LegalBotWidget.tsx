import React, { useState, useEffect } from 'react';
import { useChat } from '../../../hooks/useChat';
import { ChatWindow } from './ChatWindow';
import { ChatInput } from './ChatInput';
import { MessageCircle, X, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { config } from '../../../config';

interface LegalBotWidgetProps {
    webhookUrl?: string;
    clientId: string;
}

export const LegalBotWidget: React.FC<LegalBotWidgetProps> = ({ webhookUrl, clientId }) => {
    const finalWebhookUrl = webhookUrl || config.chatbot.webhookUrl;
    const { messages, isLoading, sendMessage, isOpen, setIsOpen, clearHistory } = useChat({ webhookUrl: finalWebhookUrl, clientId });
    const { ui } = config.chatbot;
    const HOOK_MESSAGES = ui.hookMessages || [];

    const [hookIndex, setHookIndex] = useState(0);

    // Exit Intent Logic
    useEffect(() => {
        const handleMouseLeave = (e: MouseEvent) => {
            if (e.clientY <= 0 && !isOpen) {
                setIsOpen(true);
            }
        };

        document.addEventListener('mouseleave', handleMouseLeave);
        return () => document.removeEventListener('mouseleave', handleMouseLeave);
    }, [isOpen, setIsOpen]);

    // Rotating Messages & Mobile Scroll Lock
    useEffect(() => {
        if (!isOpen) {
            const interval = setInterval(() => {
                setHookIndex((prev) => (prev + 1) % HOOK_MESSAGES.length);
            }, 5000);
            return () => clearInterval(interval);
        } else {
            const originalStyle = window.getComputedStyle(document.body).overflow;
            if (window.innerWidth < 768) {
                document.body.style.overflow = 'hidden';
            }
            return () => {
                document.body.style.overflow = originalStyle;
            };
        }
    }, [isOpen, HOOK_MESSAGES.length]);

    return (
        <>
            <AnimatePresence>
                {!isOpen && (
                    <div 
                        className="fixed right-6 z-50 flex items-center gap-3"
                        style={{ 
                            bottom: window.innerWidth < 768 ? '100px' : '24px' // Dynamic calculation for mobile sticky bar
                        }}
                    >
                        <AnimatePresence mode="wait">
                            {HOOK_MESSAGES.length > 0 && (
                                <>
                                    <motion.div
                                        key={hookIndex}
                                        initial={{ opacity: 0, x: 20, scale: 0.8 }}
                                        animate={{ opacity: 1, x: 0, scale: 1 }}
                                        exit={{ opacity: 0, x: 20, scale: 0.8 }}
                                        className="bg-black/80 backdrop-blur-xl border border-primary/20 px-6 py-3 rounded-2xl shadow-2xl hidden sm:block"
                                    >
                                        <p className="text-sm font-display font-medium text-white tracking-wide">
                                            {HOOK_MESSAGES[hookIndex]}
                                        </p>
                                    </motion.div>

                                    <motion.div
                                        key={`mobile-${hookIndex}`}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="bg-black/90 backdrop-blur-xl border border-primary/20 px-4 py-2 rounded-xl shadow-lg sm:hidden absolute bottom-20 right-0 whitespace-nowrap"
                                    >
                                        <p className="text-xs font-display font-medium text-white tracking-wide">
                                            {HOOK_MESSAGES[hookIndex]}
                                        </p>
                                    </motion.div>
                                </>
                            )}
                        </AnimatePresence>

                        <div className="relative">
                            <motion.div
                                animate={{
                                    scale: [1, 1.4, 1],
                                    opacity: [0.3, 0, 0.3],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className={`absolute inset-0 rounded-full bg-gradient-to-tr ${ui.gradient} blur-xl`}
                            />

                            <motion.button
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0, opacity: 0 }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setIsOpen(true)}
                                className={`relative w-16 h-16 md:w-20 md:h-20 bg-gradient-to-tr ${ui.gradient} text-black rounded-full shadow-[0_20px_50px_rgba(212,175,55,0.4)] transition-all duration-500 group flex items-center justify-center border border-white/10`}
                            >
                                <div className="w-full h-full rounded-full overflow-hidden flex items-center justify-center">
                                    {ui.avatarUrl ? (
                                        <img
                                            src={ui.avatarUrl}
                                            alt="Consultor"
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                    ) : (
                                        <MessageCircle size={32} className="group-hover:rotate-12 transition-transform" />
                                    )}
                                </div>

                                <motion.span
                                    animate={{
                                        y: [0, -4, 0]
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                    className="absolute -top-1 -right-1 w-6 h-6 bg-primary border-4 border-black rounded-full flex items-center justify-center text-[10px] font-bold text-black"
                                >
                                    1
                                </motion.span>
                            </motion.button>
                        </div>
                    </div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.9, filter: "blur(10px)" }}
                        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: 100, scale: 0.9, filter: "blur(10px)" }}
                        transition={{ type: "spring", damping: 30, stiffness: 200 }}
                        className="fixed inset-0 z-[100] md:inset-auto md:bottom-24 md:right-8 w-full h-[100dvh] md:w-[450px] md:h-[700px] md:max-h-[85vh] flex flex-col bg-black/60 backdrop-blur-3xl border border-white/5 md:rounded-[2.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.7)] overflow-hidden"
                    >
                        <div className="p-6 border-b border-white/5 bg-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="relative">
                                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${ui.gradient} flex items-center justify-center shadow-2xl transform -rotate-3 overflow-hidden border border-white/10`}>
                                        {ui.avatarUrl ? (
                                            <img src={ui.avatarUrl} alt="Avatar" className="w-full h-full object-cover rotate-3" />
                                        ) : (
                                            <MessageCircle size={28} className="text-black rotate-3" />
                                        )}
                                    </div>
                                    <span className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-black bg-emerald-500`}></span>
                                </div>
                                <div className="flex flex-col">
                                    <h3 className="font-display font-bold text-white text-lg tracking-tight uppercase">{ui.title}</h3>
                                    <div className="flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                        <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-[0.2em]">{ui.subtitle}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    onClick={clearHistory}
                                    className="p-3 text-zinc-500 hover:text-primary hover:bg-white/5 rounded-2xl transition-all"
                                    title="Reiniciar chat"
                                >
                                    <Trash2 size={20} />
                                </button>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-3 text-zinc-500 hover:text-white hover:bg-white/5 rounded-2xl transition-all"
                                >
                                    <X size={28} />
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 overflow-hidden relative flex flex-col">
                            <ChatWindow messages={messages} isLoading={isLoading} />
                        </div>

                        <div className="p-6 bg-white/5 border-t border-white/5">
                            <ChatInput onSend={sendMessage} isLoading={isLoading} />
                            <div className="mt-6 flex items-center justify-center gap-3 opacity-20 hover:opacity-100 transition-opacity duration-700">
                                <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-primary/50"></div>
                                <span className="text-[8px] text-primary font-bold tracking-[0.4em] uppercase">
                                    {ui.footerText}
                                </span>
                                <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-primary/50"></div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};