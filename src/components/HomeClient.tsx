"use client";
// Slugs SEO Actualizados 2026
// Integración con n8n y GuruWeb

import Image from "next/image";
import Link from "next/link";
import BookingForm from "@/components/BookingForm";
import { Award, CheckCircle2, ArrowRight, MapPin, Mail, Phone } from "lucide-react";

import { useEffect, useState } from "react";

const initialTours = [
  {
    id: "barrio-italia-mut",
    active: true,
    comingSoon: false,
    title: "Santiago Viral: MUT y Barrio Italia",
    subtitle: "Gastronomía y diseño",
    description: "Explora el vanguardista mercado MUT y finaliza en el distrito más creativo de Santiago, Barrio Italia. Una experiencia vibrante y deliciosa.",
    image: "/tours/tour-1/barrio-italia.jpg",
    slug: "tour-barrio-italia-mut",
    tag: "Nuevo",
    color: "bg-orange-50"
  },
  {
    id: "teleferico-mut",
    active: false,
    comingSoon: true,
    title: "Teleférico Sanhattan y MUT",
    subtitle: "Santiago desde las alturas",
    description: "Contempla la ciudad desde el aire y sumérgete en su mayor epicentro culinario. Una ruta cosmopolita única.",
    image: "/tours/proximamente.jpg",
    slug: "tour-teleferico-mut",
    tag: "Próximamente",
    color: "bg-blue-50"
  }
];

export default function HomeClient() {
  const [tours, setTours] = useState(initialTours);

  useEffect(() => {
    // URL de la API - usa Hostinger en producción o API local en desarrollo
    const apiUrl = process.env.NEXT_PUBLIC_API_URL
      ? `${process.env.NEXT_PUBLIC_API_URL}/tour-status.php`
      : '/api/webhook/tour-status';

    fetch(apiUrl)
      .then(res => res.json())
      .then(response => {
        // La API de Hostinger devuelve { success: true, data: {...} }
        // La API local devuelve directamente {...}
        const statusData = response.data || response;

        if (Object.keys(statusData).length > 0) {
          const updatedTours = initialTours.map(tour => ({
            ...tour,
            active: statusData[tour.slug] ?? tour.active
          }));
          setTours(updatedTours);
        }
      })
      .catch(err => console.error("Error fetching tour status:", err));
  }, []);

  return (
    <div className="flex flex-col w-full bg-white text-slate-900">

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 bg-[url('/hero-santiago.jpg')] bg-center bg-no bg-[length:cover] opacity-20 mix-blend-multiply"></div>
        <div className="relative z-10 text-center px-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-100 text-primary px-4 py-2.5 rounded-full mb-6 shadow-sm">
            <Award size={14} />
            <span className="text-xs font-black uppercase tracking-widest">Guía LocalExpert #1 en Santiago</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black font-outfit text-primary mb-4 leading-[0.9] tracking-tighter">
            CAMINA
            <br />
            <span className="text-orange-600 underline decoration-orange/20 decoration-[8px] underline-offset-3">SANTIAGO</span>
          </h1>
          <p className="text-base md:text-lg text-slate-600 mb-8 max-w-xl mx-auto font-medium leading-relaxed">
            Descubre la ciudad con Carlos, el guía mejor valorado. Sin intermediarios, sin grupos masivos. Solo historias reales.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="#tours" className="bg-primary text-white px-6 py-3 rounded-md font-black text-lg shadow-sm hover:bg-primary-dark transition-colors flex items-center justify-center gap-2">
              VER TOURS <ArrowRight size={18} />
            </Link>
            <Link href="#reservar" className="bg-orange-600 text-white px-6 py-3 rounded-md font-black text-lg shadow-sm hover:bg-orange-700 transition-colors">
              RESERVAR DIRECTA
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <span className="block text-3xl md:text-4xl font-black text-primary mb-1">15,000+</span>
              <span className="text-[0.75rem] font-black uppercase tracking-widest text-slate-400">Viajeros</span>
            </div>
            <div className="text-center">
              <span className="block text-3xl md:text-4xl font-black text-accent mb-1">4.9</span>
              <span className="text-[0.75rem] font-black uppercase tracking-widest text-slate-400">Rating</span>
            </div>
            <div className="text-center">
              <span className="block text-3xl md:text-4xl font-black text-primary mb-1">Local</span>
              <span className="text-[0.75rem] font-black uppercase tracking-widest text-slate-400">Guía</span>
            </div>
            <div className="text-center">
              <span className="block text-3xl md:text-4xl font-black text-success mb-1">100%</span>
              <span className="text-[0.75rem] font-black uppercase tracking-widest text-slate-400">Garantizado</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tours Grid */}
      <section id="tours" className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-20 text-left text-left">
            <h2 className="text-5xl md:text-7xl font-black font-outfit text-primary mb-6 leading-none">NUESTRAS <br /> <span className="text-accent underline decoration-accent/10 decoration-[8px]">RUTAS</span></h2>
            <p className="text-xl text-slate-500 font-medium">Diseñadas para ser leídas bajo el sol. Elige tu próxima aventura por Santiago.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {tours.map((tour) => {
              const isDisabled = tour.comingSoon || !tour.active;

              if (isDisabled) {
                return (
                  <div key={tour.id} className="relative flex flex-col bg-slate-50 rounded-md overflow-hidden border border-slate-100 opacity-80 cursor-default">
                    <div className="relative h-64 overflow-hidden bg-slate-200 grayscale">
                      <Image src={tour.image} alt={tour.title} fill className="object-cover transition-opacity duration-300" />
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-10">
                        <span className="text-sm font-black uppercase tracking-widest text-white px-4 py-2 rounded-full backdrop-blur-sm border border-white/20">
                          Próximamente
                        </span>
                      </div>
                    </div>
                    <div className="p-6 flex flex-col items-start text-left bg-slate-50">
                      <h3 className="text-xl font-medium font-outfit text-slate-400 leading-snappy mb-2">
                        {tour.title}
                      </h3>
                      <p className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-2">
                        {tour.subtitle}
                      </p>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {tour.description}
                      </p>
                    </div>
                  </div>
                );
              }

              return (
                <Link key={tour.id} href={`/tours/${tour.slug}`} className="group relative flex flex-col bg-white rounded-md overflow-hidden border border-slate-100 transition-all hover:-translate-y-2">
                  <div className="relative h-64 overflow-hidden bg-slate-200">
                    <Image src={tour.image} alt={tour.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute top-4 right-4 bg-white/80 backdrop-blur border border-slate-100 px-3 py-1 rounded-full z-10">
                      <span className="text-[9px] font-black uppercase tracking-widest text-primary">{tour.tag}</span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col items-start text-left">
                    <div className="flex gap-1.5 mb-2">
                      <span className="text-xs font-bold bg-slate-100 px-1.5 py-0.5 rounded text-slate-500">2.5h</span>
                      <span className="text-xs font-bold bg-slate-100 px-1.5 py-0.5 rounded text-slate-500">🇪🇸 🇬🇧</span>
                    </div>
                    <h3 className="text-xl font-black font-outfit text-primary leading-none mb-2 group-hover:text-accent transition-colors">
                      {tour.title}
                    </h3>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                      {tour.subtitle}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed font-medium">
                      {tour.description}
                    </p>
                    <div className="mt-4 flex items-center gap-1.5 text-primary font-black text-xs uppercase tracking-tighter group-hover:translate-x-2 transition-transform">
                      Ver Detalles <ArrowRight size={12} />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section id="reservar" className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-black font-outfit mb-6 uppercase tracking-tighter">RESERVA <br /> <span className="text-accent underline decoration-accent/20 decoration-[10px]">DIRECTO</span></h2>
            <p className="text-blue-100 text-xl font-bold">Sin intermediarios. Sin pagos previos. Confirmación vía WhatsApp.</p>
          </div>
          <div className="bg-white p-2 rounded-[2.5rem] shadow-2xl">
            <BookingForm />
          </div>
        </div>
      </section>

      {/* Carlos Section */}
      <section className="py-24 bg-blue-50 border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl rotate-2 relative z-10 border-8 border-white bg-slate-200">
              <Image src="/carlos/perfil.jpg" alt="Carlos" fill className="object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-accent text-white p-8 rounded-[2rem] z-20 shadow-xl max-w-[200px] text-center">
              <span className="block text-4xl font-black leading-none mb-1">#1</span>
              <span className="text-[10px] font-black uppercase tracking-widest">En Tour Local Santiago</span>
            </div>
          </div>

          <div className="text-left text-left">
            <h2 className="text-4xl md:text-5xl font-black font-outfit mb-8 text-primary uppercase leading-tight">Camina con el <br /> <span className="text-accent underline decoration-accent/20 decoration-[8px]">Experto Local</span></h2>
            <p className="text-xl text-slate-600 leading-relaxed mb-8 font-medium">
              Hola, soy <span className="text-primary font-black">Carlos</span>. He guiado a más de 15.000 personas por estas calles. Este sitio es mi casa digital para ofrecerte tours directos, honestos y sin comisiones de plataformas externas.
            </p>
            <ul className="space-y-4 mb-10">
              <li className="flex items-center gap-3 font-bold text-slate-700">
                <CheckCircle2 className="text-green-500" size={20} /> Guía Certificado Sernatur
              </li>
              <li className="flex items-center gap-3 font-bold text-slate-700">
                <CheckCircle2 className="text-green-500" size={20} /> Más de 2.000 reseñas 5/5
              </li>
            </ul>
            <Link href="/nosotros" className="inline-flex items-center gap-2 font-black text-sm uppercase tracking-wider text-primary hover:text-accent transition-colors">
              Conoce más sobre nosotros <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER ÚNICO Y FINAL */}
      <footer className="bg-primary text-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-24">

            <div className="text-left">
              <h4 className="text-2xl font-black font-outfit text-white mb-6">FWT SANTIAGO</h4>
              <p className="text-blue-100 font-medium leading-relaxed">
                Independientes, locales y apasionados. Creamos las mejores experiencias caminando por el corazón de Chile.
              </p>
            </div>

            <div className="text-left">
              <h4 className="text-xs font-black text-blue-300 uppercase tracking-widest mb-6">Secciones</h4>
              <ul className="space-y-4">
                <li><Link href="/" className="font-bold text-white hover:text-accent transition-colors">Inicio</Link></li>
                <li><Link href="#tours" className="font-bold text-white hover:text-accent transition-colors">Nuestros Tours</Link></li>
                <li><Link href="#reservar" className="font-bold text-white hover:text-accent transition-colors">Reserva Directa</Link></li>
                <li><Link href="/nosotros" className="font-bold text-white hover:text-accent transition-colors">Sobre Nosotros</Link></li>
                <li><Link href="/contacto" className="font-bold text-white hover:text-accent transition-colors">Contacto</Link></li>
                <li><Link href="/privacidad" className="font-bold text-white hover:text-accent transition-colors">Privacidad y Términos</Link></li>
              </ul>
            </div>

            <div className="text-left">
              <h4 className="text-xs font-black text-blue-300 uppercase tracking-widest mb-6">Contacto</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 font-bold text-white">
                  <MapPin size={18} className="text-accent" /> Plaza de Armas, Santiago
                </li>
                <li className="flex items-center gap-3 font-bold text-white">
                  <Mail size={18} className="text-accent" />
                  <a href="mailto:contacto@freewalkingtoursantiago.cl" className="hover:text-accent transition-colors">
                    contacto@freewalkingtoursantiago.cl
                  </a>
                </li>
                <li className="flex items-center gap-3 font-bold text-white">
                  <Phone size={18} className="text-accent" />
                  <a href="tel:+56983072325" className="hover:text-accent transition-colors">
                    +56 9 8307 2325
                  </a>
                  <span className="text-blue-300">·</span>
                  <Link href="https://wa.me/56983072325" target="_blank" rel="noopener noreferrer" className="text-sm text-blue-200 hover:text-accent transition-colors">
                    WhatsApp
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-white/10 text-center">
            <p className="text-blue-200 text-xs font-bold mb-6">
              © 2026 Free Walking Tour Santiago. Orgullosamente Chileno.
            </p>
            <Link
              href="https://www.guruweb.com.ar"
              target="_blank"
              className="group inline-flex flex-col items-center"
            >
              <span className="text-[9px] font-black uppercase tracking-[0.4em] text-blue-200 group-hover:text-accent transition-colors mb-1">
                developed by
              </span>
              <div className="flex items-center text-xl font-black font-outfit transition-all">
                <span className="text-white group-hover:text-white/80">GURU</span>
                <span className="text-accent">WEB</span>
              </div>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
