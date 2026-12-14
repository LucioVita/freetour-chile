"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface TourCarouselProps {
    images: string[];
    alt: string;
    autoPlayMs?: number;
}

export default function TourCarousel({ images, alt, autoPlayMs = 4500 }: TourCarouselProps) {
    const [index, setIndex] = useState(0);
    const total = images.length;

    const next = useCallback(() => {
        setIndex((prev) => (prev + 1) % total);
    }, [total]);

    const prev = useCallback(() => {
        setIndex((prev) => (prev - 1 + total) % total);
    }, [total]);

    useEffect(() => {
        if (total <= 1) return;
        const id = setInterval(next, autoPlayMs);
        return () => clearInterval(id);
    }, [next, autoPlayMs, total]);

    if (total === 0) return null;

    return (
        <div className="absolute inset-0 bg-slate-200 group">
            {images.map((src, i) => (
                <div
                    key={src}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${i === index ? "opacity-100" : "opacity-0"
                        }`}
                >
                    <Image
                        src={src}
                        alt={`${alt} - imagen ${i + 1}`}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority={i === 0}
                    />
                </div>
            ))}

            {/* Flechas */}
            {total > 1 && (
                <>
                    <button
                        type="button"
                        onClick={prev}
                        aria-label="Imagen anterior"
                        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/80 hover:bg-white text-primary flex items-center justify-center shadow-md backdrop-blur transition-all hover:scale-105"
                    >
                        <ChevronLeft size={22} />
                    </button>
                    <button
                        type="button"
                        onClick={next}
                        aria-label="Imagen siguiente"
                        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/80 hover:bg-white text-primary flex items-center justify-center shadow-md backdrop-blur transition-all hover:scale-105"
                    >
                        <ChevronRight size={22} />
                    </button>

                    {/* Puntos */}
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
                        {images.map((_, i) => (
                            <button
                                key={i}
                                type="button"
                                onClick={() => setIndex(i)}
                                aria-label={`Ir a imagen ${i + 1}`}
                                className={`h-2.5 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-white" : "w-2.5 bg-white/60 hover:bg-white/80"
                                    }`}
                            />
                        ))}
                    </div>
                </>
            )}

            {/* Contador */}
            {total > 1 && (
                <div className="absolute top-4 right-4 z-20 bg-black/40 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm">
                    {index + 1} / {total}
                </div>
            )}
        </div>
    );
}
