"use client";

import React from "react";

type VarianteLink = "padrao" | "destaque" | "sutil";

interface LinkAnchorProps {
    texto: string;
    href: string;
    variante?: VarianteLink;
    novaAba?: boolean;
    className?: string;
    onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

const estilosVariante: Record<VarianteLink, string> = {
    padrao:
        "text-sm font-medium text-slate-600 hover:text-red-500 focus-visible:outline-red-500",
    destaque:
        "inline-flex items-center justify-center rounded-full bg-red-500 px-5 py-2 text-sm font-semibold text-white hover:bg-red-600 focus-visible:outline-red-500",
    sutil:
        "text-sm font-medium text-slate-400 hover:text-red-500 focus-visible:outline-red-500",
};

export default function LinkAnchor({
    texto,
    href = "#",
    variante = "padrao",
    novaAba = false,
    className = "",
    onClick,
}: LinkAnchorProps) {
    return (
        <a
            href={href}
            onClick={onClick}
            target={novaAba ? "_blank" : undefined}
            rel={novaAba ? "noopener noreferrer" : undefined}
            className={`transition focus-visible:outline-2 focus-visible:outline-offset-2 ${estilosVariante[variante]} ${className}`}
        >
        {texto}
        </a>
    );
}