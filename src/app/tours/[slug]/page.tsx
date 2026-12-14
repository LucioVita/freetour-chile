import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BookingForm from "@/components/BookingForm";
import TourCarousel from "@/components/TourCarousel";
import { Clock, Star, ChevronLeft, Shield, Globe2, CircleDollarSign, Info, Bot } from "lucide-react";

import fs from "fs";
import path from "path";

interface TourDetail {
    active: boolean;
    title: string;
    tagline: string;
    description: string;
    longContent: string;
    duration: string;
    startPoint: string;
    maxGroup: string;
    languages: string;
    image: string;
    images?: string[];
    stops: string[];
    rating: number;
    reviewsCount: number;
}

const toursData: Record<string, TourDetail> = {
    "tour-barrio-italia-mut": {
        active: true,
        title: "Santiago Viral: MUT y Barrio Italia",
        tagline: "Gastronomía, diseño y vida local de vanguardia",
        description: "Un recorrido a pie por el vanguardista Mercado Urbano Tobalaba (MUT) y el bohemio Barrio Italia: la cara más moderna, creativa y deliciosa de Santiago de Chile.",
        longContent: [
            "Santiago Viral: A Pie Por el Mercado Urbano Tobalaba (MUT) y el Barrio Italia.",
            "Si te preguntas qué hacer en Santiago de Chile más allá del casco histórico, este tour a pie diseñado para explorar los epicentros culturales y gastronómicos más virales del momento, te hará descubrir la cara más moderna, creativa y deliciosa de Santiago de Chile: el vanguardista Mercado Urbano Tobalaba (MUT) y el Bohemio Barrio Italia.",
            "Parada 1: Mercado Urbano Tobalaba (MUT), el gigante gastronómico de Latinoamérica.",
            "Nuestro recorrido comienza en el MUT (Mercado Urbano Tobalaba), reconocido internacionalmente en el radar gastronómico de 50 Best Discovery y considerado el mercado culinario más viral de América Latina. Te sorprenderás con su impresionante arquitectura biológica y futurista, sus jardines colgantes y una oferta que supera los 100 restaurantes, cervecerías artesanales, cafeterías y tiendas de concepto. Desde preparaciones típicas chilenas reinventadas hasta cocina de vanguardia global, recorreremos el mercado para descubrir su increíble propuesta.",
            "Parada 2: conexión local en el Metro de Santiago.",
            "Para vivir la ciudad como un verdadero local, realizaremos un breve trayecto en el Metro de Santiago (uno de los sistemas de transporte subterráneo más modernos de Sudamérica).",
            "Parada 3: Barrio Italia, diseño, arte y vida local en Providencia.",
            "Finalizaremos nuestra ruta en el Barrio Italia, consolidado como el distrito más cool y creativo de Chile. Caminaremos por sus icónicas calles y casas convertidas en galerías de arte, tiendas de diseño independiente, anticuarios, cafés de especialidad y bares de autor. Aquí descubrirás cómo disfrutan realmente los santiaguinos de su ciudad: te revelaremos los secretos de la gastronomía chilena, la cultura del vino y las mejores terrazas escondidas para ir de copas o cenar después del recorrido.",
            "A lo largo de estas 2,5 horas, tu guía local te entregará recomendaciones personalizadas sobre qué comer en Santiago, vinos chilenos y los mejores panoramas para aprovechar al máximo tu viaje.",
            "¡Salud y bienvenidos a la mejor cara de Santiago!",
            "---",
            "Santiago at Night, a Walking Tour Through The MUT (Mercado Urbano Tobalaba) and Barrio Italia.",
            "If you’re wondering what to do in Santiago, Chile, beyond the historic city center, this walking tour designed to explore the most trending cultural and gastronomic hubs, will introduce you to the modern, creative, and delicious side of the city: the cutting-edge MUT (Mercado Urbano Tobalaba) and the bohemian Barrio Italia.",
            "Stop 1: Mercado Urbano Tobalaba (MUT) Latin America’s gastronomic giant.",
            "Our tour begins at the MUT (Mercado Urbano Tobalaba), a destination recognized internationally by *50 Best Discovery* and hailed as the most trending culinary market in Latin America. You’ll be amazed by its striking, futuristic, bio-inspired architecture and lush hanging gardens, as well as its vast selection of over 100 restaurants, craft breweries, cafés, and concept stores. From reimagined traditional Chilean dishes to cutting-edge global cuisine, the tour ends inside the market, allowing you to stay and enjoy its incredible offerings at your own pace. Over the course of these 2.5 hours, your local guide will provide personalized recommendations on what to eat in Santiago, Chilean wine, and the best activities to help you make the most of your trip.",
            "Stop 2: A local experience on the Santiago Metro.",
            "To experience the city like a true local, we’ll take a short ride on the Santiago Metro, one of the most modern underground transit systems in South America, traveling from the MUT to the heart of Barrio Italia.",
            "Stop 3: Barrio Italia, design, art, and local life in Providencia.",
            "Our route concludes in Barrio Italia, now firmly established as Chile’s coolest and most creative district. We’ll stroll through its iconic streets, where historic homes have been transformed into art galleries, independent design boutiques, antique shops, specialty coffee spots, and artisanal bars. Here, you’ll discover how the locals *santiaguinos* truly enjoy their city. We’ll share the secrets of Chilean cuisine and wine culture, and point you towards the best hidden terraces for a drink or dinner after the tour.",
            "Cheers, and welcome to the very best side of Santiago!"
        ].join('\n\n'),
        duration: "2h 30m",
        startPoint: "Mercado Urbano Tobalaba - MUT (Punto de encuentro por confirmar)",
        maxGroup: "Máx 15 personas",
        languages: "Español / English",
        image: "/tours/barrio-italia.jpg",
        images: [
            "/tours/tour-1/mut.jpg",
            "/tours/tour-1/metro.jpg",
            "/tours/tour-1/barrio-italia.jpg"
        ],
        stops: ["Mercado Urbano Tobalaba (MUT)", "Metro de Santiago", "Barrio Italia"],
        rating: 5.0,
        reviewsCount: 10
    },
    "tour-teleferico-mut": {
        active: false,
        title: "Nuevo Teleférico de Sanhattan y MUT",
        tagline: "Santiago desde las alturas",
        description: "Contempla Santiago desde las alturas en teleférico y sumérgete en su mayor epicentro culinario: el nuevo Teleférico de Sanhattan y el vanguardista Mercado Urbano Tobalaba (MUT).",
        longContent: [
            "Nuevo Teleférico de Sanhattan y Mercado Urbano Tobalaba (MUT)",
            "Contempla Santiago de Chile desde las alturas y sumérgete en su mayor epicentro culinario en este tour a pie y en teleférico. Una experiencia diseñada para descubrir dos de las grandes joyas arquitectónicas y urbanas más virales de la ciudad: el flamante Teleférico de Sanhattan (Teleférico Bicentenario) y el vanguardista Mercado Urbano Tobalaba (MUT). Si buscas qué hacer en Santiago para conocer su cara más moderna y cosmopolita, esta ruta es imprescindible.",
            "Parada 1, El Nuevo Teleférico de Sanhattan, vistas panorámicas de la Cordillera",
            "Comenzaremos nuestra aventura subiendo a bordo de la gran novedad de movilidad urbana de Chile: el nuevo teleférico de transporte público que conecta Providencia y el distrito financiero (\"Sanhattan\") con el cerro San Cristóbal. Durante este trayecto aéreo de vanguardia, disfrutarás de vistas irreales en 360 grados sobre el Cerro San Cristóbal, los rascacielos más altos de Sudamérica y el imponente telón de fondo de la Cordillera de los Andes. Tu guía te ayudará a entender en perspectiva la fascinante geografía de Santiago y cómo la ciudad se ha transformado en una metrópoli de primer nivel.",
            "Parada 2, Mercado Urbano Tobalaba (MUT), el gigante gastronómico de Latinoamérica",
            "Tras descender de las alturas, nos dirigiremos a nuestra parada final en el corazón de Las Condes: el MUT (Mercado Urbano Tobalaba), destacado en el radar internacional de 50 Best Discovery y considerado el mercado gastronómico más viral de América Latina. Te sorprenderás con su arquitectura biológica y futurista, sus jardines colgantes y una oferta que supera los 100 restaurantes, cervecerías artesanales, cafés de especialidad y tiendas de concepto. Desde la cocina tradicional chilena reinterpretada hasta propuestas de vanguardia global, finalizaremos el recorrido dentro del mercado para que puedas quedarte a explorar y degustar su increíble oferta gastronómica a tu propio ritmo.",
            "A lo largo de este tour a pie, recibirás las mejores recomendaciones locales sobre gastronomía y vinos chilenos, miradores y panoramas imperdibles para aprovechar al máximo tu estadía en Santiago.",
            "¡Ven a descubrir Santiago desde el cielo hasta la mesa!",
            "---",
            "New Sanhattan Cable Car and Mercado Urbano Tobalaba (MUT)",
            "Take in Santiago Chile, from above and immerse yourself in its premier culinary hub on this walking and cable car tour. This experience is designed to showcase two of the city’s most talked-about architectural and urban gems: the brand-new Sanhattan Cable Car (Teleférico Bicentenario) and the cutting-edge Mercado Urbano Tobalaba (MUT). If you’re looking for things to do in Santiago to experience its most modern and cosmopolitan side, this tour is a must.",
            "Stop 1, The New Sanhattan Cable Car – Panoramic Views of the Andes",
            "We begin our adventure by boarding Chile’s latest innovation in urban mobility: a new public-transport cable car connecting Providencia and the financial district known as \"Sanhattan\" with San Cristóbal Hill. During this state-of-the-art aerial journey, you’ll enjoy breathtaking 360 degree views of San Cristóbal Hill, South America’s tallest skyscrapers, and the imposing backdrop of the Andes Mountains. Your local guide will provide context on Santiago’s fascinating geography and the city’s transformation into a world class metropolis.",
            "Stop 2, Mercado Urbano Tobalaba (MUT) – Latin America’s Gastronomic Giant",
            "After descending, we head to our final stop in the heart of Las Condes: the MUT (Mercado Urbano Tobalaba)—a destination featured on the international \"50 Best Discovery\" list and widely regarded as the most viral gastronomic market in Latin America. You’ll be captivated by its futuristic, bio-inspired architecture and hanging gardens, as well as a diverse selection of over 100 establishments, including restaurants, craft breweries, specialty coffee shops, and concept stores. From reinterpreted traditional Chilean cuisine to cutting-edge global offerings, we will conclude our tour inside the market, leaving you free to explore and sample its incredible culinary selection at your own pace.",
            "Throughout this walking tour, you’ll receive the best local recommendations, from Chilean food and wine to must-see viewpoints and activities, to help you make the most of your stay in Santiago.",
            "Come and discover Santiago, from the skyline to the dining table!"
        ].join('\n\n'),
        duration: "2h 00m",
        startPoint: "Por definir",
        maxGroup: "Por definir",
        languages: "Español / English",
        image: "/tours/proximamente.jpg",
        stops: ["Teleférico Bicentenario", "Mercado Urbano Tobalaba (MUT)"],
        rating: 0,
        reviewsCount: 0
    },
};

function getTourStatus(slug: string): boolean {
    try {
        const filePath = path.join(process.cwd(), 'src', 'data', 'tours-status.json');
        if (fs.existsSync(filePath)) {
            const fileContent = fs.readFileSync(filePath, 'utf8');
            const statusData = JSON.parse(fileContent);
            return statusData[slug] ?? toursData[slug]?.active ?? false;
        }
    } catch (e) {
        console.error("Error reading tour status:", e);
    }
    return toursData[slug]?.active ?? false;
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const tour = toursData[slug];
    if (!tour) return {};

    return {
        title: tour.title,
        description: tour.description,
        alternates: {
            canonical: `https://freewalkingtoursantiago.cl/tours/${slug}`,
        },
    };
}

export default async function TourPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const baseTour = toursData[slug];

    if (!baseTour) notFound();

    // Merge status from JSON
    const tourStatus = getTourStatus(slug);
    const tour = { ...baseTour, active: tourStatus };

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "TouristTrip",
        "name": tour.title,
        "description": tour.description,
        "itinerary": tour.stops.map((stop: string) => ({ "@type": "City", "name": stop })),
        "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD",
            "description": "Free Tour / Paga lo que quieras"
        }
    };

    return (
        <main className="min-h-screen bg-white">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <section className="relative h-[60vh] md:h-[70vh] flex items-end overflow-hidden">
                {tour.images && tour.images.length > 1 ? (
                    <TourCarousel images={tour.images} alt={tour.title} />
                ) : (
                    <div className="absolute inset-0 bg-slate-200">
                        <Image src={tour.image} alt={tour.title} fill className="object-cover" priority />
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full text-left">
                    <Link href="/#tours" className="inline-flex items-center gap-2 mb-6 text-primary font-bold hover:gap-4 transition-all">
                        <ChevronLeft size={20} /> VOLVER A LOS TOURS
                    </Link>
                    <div className="flex flex-wrap gap-2 mb-4">
                        <span className="bg-white/90 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-primary border border-slate-100 flex items-center gap-1">
                            🇪🇸 Español
                        </span>
                        <span className="bg-white/90 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-primary border border-slate-100 flex items-center gap-1">
                            🇬🇧 English
                        </span>
                    </div>
                    <h1 className="text-5xl md:text-8xl font-black font-outfit text-primary tracking-tighter mb-4 leading-none">{tour.title}</h1>
                    <p className="text-xl md:text-3xl font-bold text-accent uppercase tracking-widest">{tour.tagline}</p>
                </div>
            </section>

            <section className="py-20 text-left">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-16">
                    <div className="lg:col-span-2">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                            {[
                                { icon: Clock, label: "DURACIÓN", val: tour.duration },
                                { icon: Globe2, label: "IDIOMAS", val: "ES/EN" },
                                { icon: CircleDollarSign, label: "PRECIO", val: "Free Tour" },
                                { icon: Star, label: "RESEÑAS", val: `${tour.rating}/5` }
                            ].map((s, i) => (
                                <div key={i} className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex flex-col items-center">
                                    <s.icon className="text-accent mb-2" size={20} />
                                    <span className="text-[10px] font-black text-slate-400">{s.label}</span>
                                    <span className="font-bold text-primary text-sm sm:text-base">{s.val}</span>
                                </div>
                            ))}
                        </div>

                        <article className="prose prose-xl prose-slate max-w-none text-left">
                            <h2 className="text-4xl font-black font-outfit text-primary mb-8 subrayado-accent inline-block">LA EXPERIENCIA CON CARLOS</h2>

                            {/* CAJA DE EXPLICACIÓN FREE TOUR */}
                            <div className="bg-blue-50 border border-blue-100 p-8 rounded-[2rem] mb-12 flex flex-col md:flex-row gap-6 items-start">
                                <div className="bg-white p-4 rounded-2xl shadow-sm">
                                    <Info className="text-primary" size={28} />
                                </div>
                                <div className="text-left">
                                    <h4 className="text-xl font-black text-primary mb-2">¿Cómo funciona un Free Tour?</h4>
                                    <p className="text-base text-slate-600 font-medium leading-relaxed">
                                        No tienen precio fijo. Al finalizar, cada persona aporta lo que considere justo según su satisfacción. Como orientación, se recomienda un aporte mínimo de <strong>$10 USD (o equivalente)</strong> por asistente para valorar el trabajo del guía.
                                    </p>
                                </div>
                            </div>

                            <p className="text-xl font-semibold text-slate-600 mb-10 leading-relaxed italic">
                                &ldquo;{tour.description}&rdquo;
                            </p>

                            {(() => {
                                const parts = tour.longContent.split('\n\n---\n\n');
                                const esParas = (parts[0] || '').split('\n\n').filter(Boolean);
                                const enParas = parts[1] ? parts[1].split('\n\n').filter(Boolean) : [];

                                const renderPara = (p: string, i: number, italic: boolean) => {
                                    const clean = p.trim();
                                    const isStop = /^(parada|stop)\s*\d/i.test(clean);
                                    if (isStop) {
                                        return (
                                            <p key={i} className="text-xl md:text-2xl font-black text-primary leading-snug mt-4 not-italic">
                                                {clean}
                                            </p>
                                        );
                                    }
                                    return <p key={i} className={italic ? 'italic text-slate-600' : ''}>{p}</p>;
                                };

                                return (
                                    <>
                                        {/* Etiqueta Español */}
                                        <div className="mb-6">
                                            <span className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-primary bg-orange-50 border border-orange-100 px-4 py-2 rounded-full">
                                                🇪🇸 Español
                                            </span>
                                        </div>

                                        {/* Contenido Español */}
                                        <div className="space-y-6 text-slate-700 leading-relaxed mb-16">
                                            {esParas.map((p, i) => renderPara(p, i, false))}
                                        </div>

                                        {enParas.length > 0 && (
                                            <>
                                                {/* Divisor de idioma */}
                                                <div className="my-12 flex items-center gap-4">
                                                    <span className="h-px flex-1 bg-slate-200" />
                                                    <span className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-slate-500 bg-slate-100 px-4 py-2 rounded-full">
                                                        🇬🇧 English Version
                                                    </span>
                                                    <span className="h-px flex-1 bg-slate-200" />
                                                </div>

                                                {/* Contenido Inglés (italic + fondo tenue) */}
                                                <div className="space-y-6 italic text-slate-600 leading-relaxed mb-16 rounded-2xl bg-slate-50 border-l-4 border-accent px-6 py-8">
                                                    {enParas.map((p, i) => renderPara(p, i, true))}
                                                </div>
                                            </>
                                        )}
                                    </>
                                );
                            })()}

                            <div>
                                <h3 className="text-2xl font-black text-primary mb-10 tracking-widest uppercase">PUNTOS CLAVE DEL RECORRIDO</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {tour.stops.map((stop: string, i: number) => (
                                        <div key={i} className="flex items-center gap-4 p-6 bg-white border border-slate-100 rounded-3xl shadow-sm hover:border-accent/40 transition-all">
                                            <div className="w-10 h-10 bg-accent text-white rounded-2xl flex items-center justify-center font-black">{i + 1}</div>
                                            <span className="font-bold text-primary">{stop}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </article>
                    </div>

                    <div className="lg:col-span-1">
                        <div className="sticky top-32">
                            <div className="bg-white p-8 rounded-[3rem] shadow-2xl border border-slate-100 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-1000" />

                                {tour.active ? (
                                    <>
                                        <div className="flex items-center gap-2 mb-6 text-green-600 font-black text-[10px] uppercase tracking-widest">
                                            <Shield size={14} /> Espacios disponibles hoy
                                        </div>
                                        <h4 className="text-3xl font-black font-outfit text-primary mb-8">ASEGURA TU LUGAR</h4>
                                        <BookingForm />
                                    </>
                                ) : (
                                    <div className="text-center py-10">
                                        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-400">
                                            <Clock size={32} />
                                        </div>
                                        <h4 className="text-2xl font-black font-outfit text-primary mb-4 uppercase">NO DISPONIBLE</h4>
                                        <p className="text-slate-500 font-medium leading-relaxed mb-6">
                                            Carlos no está realizando este tour en este momento. Vuelve pronto para nuevas fechas.
                                        </p>
                                        <a
                                            href="https://wa.me/56983072325?text=%C2%A1Hola%20Carlos!%20Quiero%20informaci%C3%B3n%20sobre%20este%20tour."
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full py-4 bg-primary/5 border border-primary/10 rounded-2xl font-black text-primary hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2"
                                        >
                                            <Bot size={20} /> ESCRIBIR POR WHATSAPP
                                        </a>
                                    </div>
                                )}

                                <div className="mt-8 pt-8 border-t border-slate-100 flex items-center gap-4">
                                    <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center overflow-hidden border-2 border-white shadow-sm">
                                        <Image src="/carlos/perfil.jpg" alt="Carlos" width={48} height={48} className="object-cover" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase">Guía Senior</p>
                                        <p className="font-black text-primary leading-none">Carlos te recibirá en el punto de encuentro</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
