import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacidad y Términos",
  description:
    "Política de privacidad y condiciones de reserva de los recorridos de Free Walking Tour Santiago.",
  alternates: {
    canonical: "https://freewalkingtoursantiago.cl/privacidad",
  },
};

export default function PrivacidadPage() {
  return (
    <main className="min-h-screen bg-white pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all mb-8"
        >
          <ArrowLeft size={18} /> Volver al inicio
        </Link>

        <h1 className="text-4xl md:text-5xl font-black font-outfit text-primary tracking-tight mb-8">
          Privacidad y Términos del Servicio
        </h1>

        <div className="space-y-8 text-slate-700 leading-relaxed">
          <section>
            <h2 className="text-2xl font-black font-outfit text-primary mb-3">
              1. Modalidad Free Tour
            </h2>
            <p>
              Nuestros recorridos a pie no tienen una tarifa fija previa ni requieren pago anticipado con tarjeta. Al finalizar el tour, cada participante aporta de forma libre y voluntaria según su nivel de satisfacción.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black font-outfit text-primary mb-3">
              2. Datos de Reserva y Privacidad
            </h2>
            <p>
              Los datos ingresados en el formulario de reserva (nombre, fecha, horario, cantidad de personas y tour seleccionado) se utilizan exclusivamente para coordinar tu asistencia mediante WhatsApp con nuestro guía Carlos Vásquez. No vendemos ni cedemos información personal a terceros.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black font-outfit text-primary mb-3">
              3. Transporte y Gastos Personales
            </h2>
            <p>
              En rutas que incluyen conexión en Metro de Santiago u otros medios de transporte o consumos personales en mercados (como MUT), cada participante cubre su propio pasaje o consumo.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black font-outfit text-primary mb-3">
              4. Contacto
            </h2>
            <p>
              Para modificar o cancelar una reserva, o ejercer consultas sobre tus datos, escríbenos a{" "}
              <a
                href="mailto:contacto@freewalkingtoursantiago.cl"
                className="font-bold text-primary underline hover:text-accent"
              >
                contacto@freewalkingtoursantiago.cl
              </a>{" "}
              o al{" "}
              <a
                href="tel:+56983072325"
                className="font-bold text-primary underline hover:text-accent"
              >
                +56 9 8307 2325
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
