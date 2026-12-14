import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, CheckCircle2, ArrowLeft, MapPin, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Sobre Nosotros",
  description:
    "Conoce a Carlos Vásquez, guía certificado Sernatur y fundador de Free Walking Tour Santiago. Más de 15.000 viajeros guiados sin intermediarios.",
  alternates: {
    canonical: "https://freewalkingtoursantiago.cl/nosotros",
  },
};

export default function NosotrosPage() {
  return (
    <main className="min-h-screen bg-white pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all mb-8"
        >
          <ArrowLeft size={18} /> Volver al inicio
        </Link>

        <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-100 text-primary px-4 py-2 rounded-full mb-6">
          <Award size={14} />
          <span className="text-xs font-black uppercase tracking-widest">
            Guía Certificado Sernatur
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl font-black font-outfit text-primary tracking-tight mb-8">
          Sobre Free Walking Tour <span className="text-accent">Santiago</span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start mb-12">
          <div className="aspect-square relative rounded-3xl overflow-hidden border-4 border-slate-100 shadow-lg bg-slate-100">
            <Image
              src="/carlos/perfil.jpg"
              alt="Carlos Vásquez, guía local en Santiago de Chile"
              fill
              className="object-cover"
            />
          </div>
          <div className="md:col-span-2 space-y-5 text-slate-700 text-lg leading-relaxed">
            <p>
              Hola, soy <strong className="text-primary">Carlos Vásquez</strong>, guía local en Santiago de Chile. A lo largo de los años he acompañado a más de <strong>15.000 viajeros</strong> de todo el mundo a descubrir la historia, la arquitectura, la gastronomía y la vida cotidiana de nuestra capital.
            </p>
            <p>
              <strong>Free Walking Tour Santiago</strong> nace para ofrecer experiencias directas, honestas y en grupos manejables, sin comisiones de plataformas externas ni intermediarios.
            </p>
            <ul className="space-y-3 pt-2">
              <li className="flex items-center gap-3 font-bold text-slate-800">
                <CheckCircle2 className="text-green-600 shrink-0" size={20} />
                Guía turístico certificado por Sernatur
              </li>
              <li className="flex items-center gap-3 font-bold text-slate-800">
                <ShieldCheck className="text-primary shrink-0" size={20} />
                Tours en Español e Inglés bajo modalidad aporte voluntario
              </li>
              <li className="flex items-center gap-3 font-bold text-slate-800">
                <MapPin className="text-accent shrink-0" size={20} />
                Base en Santiago de Chile (Centro, Providencia y Las Condes)
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-black font-outfit text-primary mb-2">
              ¿Listo para caminar Santiago?
            </h2>
            <p className="text-slate-600 font-medium">
              Revisa nuestras rutas disponibles y reserva directo sin pago previo.
            </p>
          </div>
          <Link
            href="/#reservar"
            className="bg-accent text-white px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-wider hover:bg-orange-600 transition-colors shrink-0"
          >
            Reservar Ahora
          </Link>
        </div>
      </div>
    </main>
  );
}
