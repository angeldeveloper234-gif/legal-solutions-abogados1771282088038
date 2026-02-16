export const config = {
    // Unique Client ID for this Landing Page
    landingClientId: "47bf35e1-63bc-488a-a9e4-8b26872b093c",

    // Webhook for the 'SpeedContactForm' (Leads)
    contactFormWebhook: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook-test/contact-form",

    // Supabase Configuration
    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL,
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    },

    // External Links
    bookingUrl: "#contact",
    paymentLink: "https://buy.stripe.com/",
    googleMapsReviewUrl: "https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID",

    // Chatbot Configuration
    chatbot: {
        webhookUrl: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook/187f7214-634a-4ba4-ae42-f1518eb50fa2/chat",
        ui: {
            title: "Asistente Legal",
            subtitle: "Soporte Jurídico 24/7",
            placeholder: "Describa su caso legal...",
            launcherLabel: "Ayuda Legal",
            footerText: "Legal Solutions MX",
            avatarUrl: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=400&auto=format&fit=crop",
            primaryColor: "bg-[#D4AF37] hover:bg-[#C6A87C]",
            gradient: "from-[#D4AF37] to-[#8C7350]",
            accentColor: "bg-emerald-500",
            hookMessages: [
                "¿Necesitas ayuda legal?",
                "Consulta gratuita aquí",
                "Habla con un abogado experto"
            ],
            mobileBottomOffset: "90px"
        },
        messages: {
            welcome: "Bienvenido a Legal Solutions. Soy su asistente virtual. ¿En qué área legal requiere asesoría hoy?",
            reset: "Conversación reiniciada.",
            error: "Error de conexión. Por favor reintente.",
            fallback: "No he podido procesar eso. ¿Podría ser más específico?",
            negativeIntentKeywords: ['no me sirve', 'inútil', 'basura', 'humano', 'persona']
        }
    },

    // Dynamic Content (Premium Architecture)
    dynamicContent: {
        city: "Toluca",
        localAnchor: "Tribunales de Toluca",
        stats: {
            projectsCompleted: 1200,
            experienceYears: 15,
            revenueImpact: "50" // Millones recuperados (ejemplo)
        },
        specialization: {
            title: "Defensa Legal",
            pain: "Incertidumbre Jurídica",
            ego: "Tranquilidad Total",
            hook: "Soluciones de"
        },
        roadmap: [
            { step: "01", title: "Diagnóstico", desc: "Evaluación inicial de la situación legal y riesgos." },
            { step: "02", title: "Estrategia", desc: "Diseño de la defensa o estructura corporativa a medida." },
            { step: "03", title: "Resolución", desc: "Ejecución legal y protección de intereses." }
        ],
        contact: {
            phone: "+52 729 339 1070",
            email: "contacto@legalsolutions.mx",
            address: "Toluca, Estado de México",
            mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3766.055627289568!2d-99.6766656!3d19.2790553!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85cd89306f1c5c47%3A0xe73626bacd9fe764!2sLegal%20Solutions%20(ABOGADOS%20TOLUCA)!5e0!3m2!1ses!2smx!4v1700000000000!5m2!1ses!2smx"
        }
    },

    // Expanded Testimonials
    testimonials: [
        {
            name: "Erikiss Gonzalez",
            role: "Cliente Verificado",
            text: "Un despacho profesional que me ayuda paso a paso con cada duda. Excelente servicio.",
            tags: ["Profesionalismo", "Atención"]
        },
        {
            name: "Maria de Jesus Hernandez",
            role: "Cliente Verificado",
            text: "Excelente servicio, asesorías, atención y resultados. Lo recomiendo ampliamente.",
            tags: ["Resultados", "Confianza"]
        },
        {
            name: "Lety Ram",
            role: "Cliente Verificado",
            text: "Un buen servicio, muy buena atención, resolviéndome todas mis dudas.",
            tags: ["Claridad", "Servicio"]
        }
    ],

    // Demo User Data
    demoUser: {
        name: "Usuario Demo",
        email: "usuario@ejemplo.com",
        whatsapp: "+527293391070"
    },

    // Analytics Configuration
    analytics: {
        webhookUrl: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook-test/analytics",
        enabled: true
    }
};