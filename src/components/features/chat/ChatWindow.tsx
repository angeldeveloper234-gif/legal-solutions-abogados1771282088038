import React, { useEffect, useRef } from 'react';
import { Message } from '../../../hooks/useChat';
import { Bot, User, Volume2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpeech } from '../../../hooks/useSpeech';
import { config } from '../../../config';

interface ChatWindowProps {
    messages: Message[];
    isLoading: boolean;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading }) => {
    const bottomRef = useRef<HTMLDivElement>(null);
    const { speak, isSpeaking, stopSpeaking } = useSpeech();
    const { ui } = config.chatbot;

    // Auto-scroll to bottom
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading],);

    // Format time helper
    const formatTime = (date: Date) => {
        return new Intl.DateTimeFormat('es-AR', { hour: '2-digit', minute: '2-digit' }).format(date);
    };

    return (
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-6 space-y-8 custom-scrollbar min-h-0">
            <AnimatePresence>
                {messages.map((msg) => (
                    <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex gap-4 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                    >
                        {/* Avatar */}
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border border-white/10 overflow-hidden shadow-lg ${msg.sender === 'bot' ? `bg-gradient-to-tr ${ui.gradient}` : 'bg-zinc-800'
                            }`}>
                            {msg.sender === 'bot' ? (
                                ui.avatarUrl ? <img src={ui.avatarUrl} alt="Consultor" className="w-full h-full object-cover" /> : <Bot size={20} className="text-black" />
                            ) : (
                                <User size={20} className="text-zinc-400" />
                            )}
                        </div>

                        {/* Message Bubble */}
                        <div className={`flex flex-col max-w-[85%] ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                            <div className={`p-5 rounded-2xl text-[13px] font-sans font-light leading-relaxed relative group shadow-2xl transition-all duration-300 ${msg.sender === 'user'
                                ? 'bg-zinc-900 text-white border border-white/5 rounded-tr-sm hover:border-primary/30'
                                : `bg-black/40 backdrop-blur-md text-white border border-white/10 rounded-tl-sm hover:border-primary/30`
                                }`}>
                                <p className="whitespace-pre-wrap break-words">{msg.text}</p>

                                {/* Audio Output Button (Only for Bot) */}
                                {msg.sender === 'bot' && (
                                    <button
                                        onClick={() => isSpeaking ? stopSpeaking() : speak(msg.text)}
                                        className={`absolute -right-12 top-2 p-2 rounded-xl bg-black border border-white/10 text-zinc-500 opacity-0 group-hover:opacity-100 transition-all hover:text-primary hover:border-primary/30 ${isSpeaking ? 'text-primary opacity-100 border-primary/30' : ''}`}
                                        title="Escuchar"
                                    >
                                        <Volume2 size={16} />
                                    </button>
                                )}
                            </div>

                            {/* Metadata / Sources */}
                            <div className="flex items-center gap-3 mt-2 px-1">
                                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{formatTime(msg.timestamp)}</span>
                                {msg.sources && msg.sources.length > 0 && (
                                    <div className="flex gap-2">
                                        {msg.sources.map((source, idx) => (
                                            <a
                                                key={idx}
                                                href={source.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-[9px] bg-white/5 text-zinc-400 px-2 py-1 rounded-md border border-white/5 hover:text-primary hover:border-primary/20 transition-all uppercase font-bold tracking-tighter"
                                            >
                                                {source.title || 'Referencia'}
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Escalation Button (Negative Intent) */}
                            {msg.sender === 'bot' && msg.escalate && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    className="mt-3 w-full"
                                >
                                    <button className="w-full flex items-center justify-center gap-3 bg-primary text-black font-bold uppercase tracking-widest text-[10px] py-4 px-6 rounded-xl hover:bg-accent transition-all shadow-lg">
                                        <AlertCircle size={16} />
                                        Hablar con Consultor Senior
                                    </button>
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>

            {isLoading && (
                <div className="flex gap-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${ui.gradient} flex items-center justify-center shrink-0 shadow-xl border border-white/10`}>
                        <Bot size={20} className="text-black" />
                    </div>
                    <div className="bg-black/20 border border-white/10 p-5 rounded-2xl rounded-tl-sm flex gap-2 items-center">
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                        <div className="w-2 h-2 bg-primary/60 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                        <div className="w-2 h-2 bg-primary/30 rounded-full animate-bounce"></div>
                    </div>
                </div>
            )}

            <div ref={bottomRef} className="h-4" />
        </div>
    );
};
