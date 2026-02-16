import {
    Navbar,
    Hero,
    Features,
    Stats,
    Roadmap,
    Testimonials,
    Contact,
    Footer
} from "@/components/sections";

import { LegalBotWidget } from "@/components/features/LegalBotWidget";
import { CustomCursor } from "@/components/features/CustomCursor";
import { StickyCallBar } from "@/components/features/StickyCallBar";
import { SocialProofToast } from "@/components/features/SocialProofToast";
import { ThemeToggle } from "@/components/features/ThemeToggle";
import { config } from "@/config";

export function Home() {
    return (
        <main className="bg-background text-foreground relative overflow-x-hidden">
            <div className="noise-bg" />
            
            <Navbar />
            <Hero />
            <Stats />
            <Features />
            <Roadmap />
            <Testimonials />
            <Contact />
            <Footer />

            <div className="fixed top-4 right-4 z-50 hidden md:block">
                <ThemeToggle />
            </div>

            <SocialProofToast />

            <LegalBotWidget
                webhookUrl={config.chatbot.webhookUrl}
                clientId={config.landingClientId}
            />
            
            <StickyCallBar />

            <CustomCursor />
        </main>
    );
}