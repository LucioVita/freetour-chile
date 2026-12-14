"use client";

import { useState } from "react";
import { Mail, Users, Loader2, CheckCircle2 } from "lucide-react";

const WHATSAPP_NUMBER = "56983072325";

const TOUR_NAMES: Record<string, string> = {
    "tour-barrio-italia-mut": "Santiago Viral: MUT y Barrio Italia",
    "tour-teleferico-mut": "Teleférico Sanhattan y MUT",
};

function formatFecha(fecha: string): string {
    if (!fecha) return "";
    const [y, m, d] = fecha.split("-");
    if (!y || !m || !d) return fecha;
    return `${d}/${m}/${y}`;
}

export default function BookingForm() {
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [waUrl, setWaUrl] = useState("");
    const [formData, setFormData] = useState({
        tour: "tour-barrio-italia-mut",
        nombre: "",
        email: "",
        fecha: "",
        hora: "11:00",
        personas: "1",
    });

    const buildWhatsAppUrl = () => {
        const lines = [
            "*NUEVA RESERVA - Free Walking Tour Santiago*",
            "",
            `👤 Nombre: ${formData.nombre}`,
            `📧 Email: ${formData.email}`,
            `🎫 Tour: ${TOUR_NAMES[formData.tour] || formData.tour}`,
            `📅 Fecha: ${formatFecha(formData.fecha)}`,
            `⏰ Hora: ${formData.hora}`,
            `👥 Personas: ${formData.personas}`,
        ];
        const message = lines.join("\n");
        return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const url = buildWhatsAppUrl();
        setWaUrl(url);

        // Abrimos WhatsApp con el mensaje de reserva ya redactado
        const win = window.open(url, "_blank", "noopener,noreferrer");
        if (!win) {
            // Si el navegador bloquea el popup, redirigimos en la misma pestaña
            window.location.href = url;
        }

        setTimeout(() => {
            setLoading(false);
            setSubmitted(true);
        }, 100);
    };

    if (submitted) {
        return (
            <div className="flex flex-col items-center justify-center p-12 text-center animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="text-green-600" size={40} />
                </div>
                <h3 className="text-2xl font-black text-primary mb-4 uppercase">¡RESERVA ENVIADA!</h3>
                <p className="text-slate-600 font-bold mb-8 leading-relaxed">
                    Abrimos WhatsApp con tus datos. Solo debes <strong>enviar el mensaje</strong> para que Carlos te confirme la reserva.
                </p>
                <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-black text-green-700 uppercase tracking-widest hover:text-green-800 transition-colors mb-4"
                >
                    ¿No se abrió? Abrir WhatsApp
                </a>
                <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-black text-slate-400 uppercase tracking-widest hover:text-primary transition-colors"
                >
                    Hacer otra reserva
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-2 text-left">
            <div className="space-y-4">
                <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Selecciona tu experiencia</label>
                    <select
                        className="w-full p-4 bg-slate-50 border border-slate-100 rounded-md font-bold text-primary focus:ring-2 focus:ring-accent outline-none appearance-none cursor-pointer"
                        value={formData.tour}
                        onChange={(e) => setFormData({ ...formData, tour: e.target.value })}
                        disabled={loading}
                    >
                        <option value="tour-barrio-italia-mut">Santiago Viral: MUT y Barrio Italia</option>
                        <option value="tour-teleferico-mut">Teleférico Sanhattan y MUT - PRÓXIMAMENTE</option>
                    </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Tu Nombre</label>
                        <input
                            type="text"
                            placeholder="Ej: Alex Smith"
                            required
                            className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-primary focus:ring-2 focus:ring-accent outline-none"
                            value={formData.nombre}
                            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                            disabled={loading}
                        />
                    </div>
                    <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Email de contacto</label>
                        <input
                            type="email"
                            placeholder="tu@email.com"
                            required
                            className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-primary focus:ring-2 focus:ring-accent outline-none"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            disabled={loading}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Fecha</label>
                        <input
                            type="date"
                            required
                            className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-primary focus:ring-2 focus:ring-accent outline-none"
                            value={formData.fecha}
                            onChange={(e) => {
                                const newFecha = e.target.value;
                                const isSunday = new Date(newFecha + "T12:00:00").getDay() === 0;
                                // Si es domingo, forzar hora 11:00, otherwise mantener hora actual o 15:00
                                const defaultHour = isSunday ? "11:00" 
                                    : (formData.hora && formData.hora !== "15:00" ? formData.hora : "11:00");
                                setFormData({
                                    ...formData,
                                    fecha: newFecha,
                                    hora: isSunday ? "11:00" : defaultHour
                                });
                            }}
                            disabled={loading}
                        />
                    </div>
                    <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Hora de inicio</label>
                        <div className="relative">
                            <select
                                required
                                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-primary focus:ring-2 focus:ring-accent outline-none appearance-none cursor-pointer"
                                value={formData.hora}
                                onChange={(e) => setFormData({ ...formData, hora: e.target.value })}
                                disabled={loading}
                            >
                                <option value="11:00">11:00 AM</option>
                                {formData.fecha && new Date(formData.fecha + "T12:00:00").getDay() !== 0 && (
                                    <option value="15:00">15:00 PM</option>
                                )}
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400"><path d="m6 9 6 6 6-6" /></svg>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">¿Cuántos son?</label>
                    <div className="relative">
                        <input
                            type="number"
                            min="1"
                            required
                            className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-primary focus:ring-2 focus:ring-accent outline-none"
                            value={formData.personas}
                            onChange={(e) => setFormData({ ...formData, personas: e.target.value })}
                            disabled={loading}
                        />
                        <Users className="absolute right-4 top-4 text-slate-300" size={20} />
                    </div>
                </div>
            </div>

            <button
                type="submit"
                disabled={loading}
                className={`mt-4 w-full py-6 rounded-3xl font-black text-xl shadow-xl transition-all flex items-center justify-center gap-3 group ${loading ? "bg-slate-200 text-slate-400 cursor-not-allowed" : "bg-primary text-white hover:bg-primary-dark"
                    }`}
            >
                {loading ? (
                    <Loader2 className="animate-spin text-primary" size={24} />
                ) : (
                    <>
                        <Mail className="group-hover:scale-110 transition-transform" />
                        RESERVAR
                    </>
                )}
            </button>

            <p className="text-[10px] text-center font-bold text-slate-400 uppercase tracking-tighter">
                {loading ? "Procesando reserva..." : "Confirmación rápida • Sin tarjetas"}
            </p>
        </form>
    );
}
