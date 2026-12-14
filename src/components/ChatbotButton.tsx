'use client';

import { MessageCircle } from "lucide-react";

const WHATSAPP_URL = `https://wa.me/56983072325?text=${encodeURIComponent(
    "¡Hola Carlos! Quiero información sobre tus tours en Santiago."
)}`;

export default function ChatbotButton({ className }: { className: string }) {
    return (
        <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={className}
        >
            <MessageCircle size={20} /> ESCRIBIR POR WHATSAPP
        </a>
    );
}
