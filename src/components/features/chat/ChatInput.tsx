import React, { useState, useEffect, useRef } from 'react';
import { Send, Mic, MicOff } from 'lucide-react';
import { useSpeech } from '../../../hooks/useSpeech';
import { config } from '../../../config';

interface ChatInputProps {
    onSend: (text: string) => void;
    isLoading: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSend, isLoading }) => {
    const { ui } = config.chatbot;
    const [inputValue, setInputValue] = useState('');
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const { isListening, startListening, stopListening, transcript, setTranscript } = useSpeech();

    // Sync speech transcript to input
    useEffect(() => {
        if (transcript) {
            setInputValue(transcript);
        }
    }, [transcript]);

    const handleSend = () => {
        if (!inputValue.trim() || isLoading) return;
        onSend(inputValue);
        setInputValue('');
        setTranscript(''); // Clear speech buffer

        // Reset height
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setInputValue(e.target.value);
        // Auto-grow
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    };

    const toggleListening = () => {
        if (isListening) {
            stopListening();
        } else {
            startListening();
        }
    };

    return (
        <div className="relative overflow-hidden transition-all duration-500">
            {/* Visual Feedback for Voice */}
            {isListening && (
                <div className={`absolute -top-12 left-1/2 -translate-x-1/2 bg-gradient-to-r ${ui.gradient} text-black text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full animate-pulse flex items-center gap-2 shadow-2xl border border-white/20`}>
                    <Mic size={14} /> Analizando Voz...
                </div>
            )}

            <div className="flex items-end gap-3 bg-white/5 p-3 rounded-[1.5rem] border border-white/5 focus-within:border-primary/40 transition-all duration-500 backdrop-blur-md">
                <button
                    onClick={toggleListening}
                    className={`p-3 rounded-xl transition-all duration-300 ${isListening
                        ? 'bg-primary/20 text-primary hover:bg-primary/30'
                        : 'text-zinc-500 hover:bg-white/5 hover:text-white'
                        }`}
                    title={isListening ? "Detener grabación" : "Usar micrófono"}
                >
                    {isListening ? <MicOff size={22} /> : <Mic size={22} />}
                </button>

                <textarea
                    ref={textareaRef}
                    value={inputValue}
                    onChange={handleInput}
                    onKeyDown={handleKeyDown}
                    placeholder={ui.placeholder}
                    className="flex-1 bg-transparent border-none outline-none text-sm text-white placeholder:text-zinc-600 resize-none max-h-40 py-3 font-sans font-light leading-relaxed"
                    rows={1}
                />

                <button
                    onClick={handleSend}
                    disabled={!inputValue.trim() || isLoading}
                    className={`p-4 bg-gradient-to-tr ${ui.gradient} text-black rounded-2xl hover:brightness-125 disabled:opacity-20 disabled:grayscale transition-all duration-500 shadow-xl shadow-primary/10 flex items-center justify-center`}
                >
                    <Send size={20} />
                </button>
            </div>
        </div>
    );
};
