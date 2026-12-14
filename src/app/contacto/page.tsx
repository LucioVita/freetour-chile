import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contáctate directamente con Carlos de Free Walking Tour Santiago por WhatsApp, teléfono o correo electrónico.",
  alternates: {
    canonical: "https://freewalkingtoursantiago.cl/contacto",
  },
};

export default function ContactoPage() {
  return (
    <main className="min-h-screen bg-white pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all mb-8"
        >
          <ArrowLeft size={18} /> Volver al inicio
        </Link>

        <h1 className="text-4xl md:text-6xl font-black font-outfit text-primary tracking-tight mb-4">
          Contacto <span className="text-accent">Directo</span>
        </h1>
        <p className="text-lg text-slate-600 font-medium mb-12 max-w-2xl">
          ¿Tienes dudas sobre los horarios, puntos de encuentro o tours privados en Santiago? Escríbenos directamente sin intermediarios.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8">
            <Mail className="text-accent mb-4" size={28} />
            <h2 className="text-xl font-black font-outfit text-primary mb-2">
              Correo Electrónico
            </h2>
            <p className="text-slate-600 text-sm mb-4">
              Para consultas generales, grupos privados o colaboraciones.
            </p>
            <a
              href="mailto:contacto@freewalkingtoursantiago.cl"
              className="font-bold text-primary hover:text-accent transition-colors break-all"
            >
              contacto@freewalkingtoursantiago.cl
            </a>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8">
            <Phone className="text-accent mb-4" size={28} />
            <h2 className="text-xl font-black font-outfit text-primary mb-2">
              Teléfono y WhatsApp
            </h2>
            <p className="text-slate-600 text-sm mb-4">
              Atención rápida para confirmaciones y consultas del día.
            </p>
            <div className="flex flex-col gap-2">
              <a
                href="tel:+56983072325"
                className="font-bold text-primary hover:text-accent transition-colors"
              >
                +56 9 8307 2325
              </a>
              <a
                href="https://wa.me/56983072325"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-black text-green-700 hover:text-green-800 transition-colors"
              >
                <MessageCircle size={16} /> Escribir por WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-100 rounded-3xl p-8 flex items-start gap-4">
          <MapPin className="text-primary shrink-0 mt-1" size={24} />
          <div>
            <h2 className="text-xl font-black font-outfit text-primary mb-1">
              Ubicación
            </h2>
            <p className="text-slate-700 font-medium">
              Santiago, Región Metropolitana, Chile. Operamos rutas en Plaza de Armas, Barrio Italia (Providencia) y Mercado Urbano Tobalaba (Las Condes).
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
