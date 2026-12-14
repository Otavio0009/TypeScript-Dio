import Link from "next/link";

type VarianteBotao = "primario" | "secundario" | "claro";

interface BotaoLinkProps {
    texto: string;
    href: string;
    variante?: VarianteBotao;
    className?: string;
    onClick?: () => void;
}

const estilosVariante: Record<VarianteBotao, string> = {
    primario:
        "bg-red-700 text-white hover:bg-red-800 focus-visible:outline-red-700",
    secundario:
        "border border-red-700 text-red-700 bg-transparent hover:bg-red-50 focus-visible:outline-red-700",
    claro:
        "bg-white text-red-800 hover:bg-red-100 focus-visible:outline-white",
};

export default function Button({
    texto,
    href = "#",
    variante = "primario",
    className = "",
    onClick,
}: BotaoLinkProps) {
    return (
        <Link
            href={href}
            onClick={onClick}
            className={`inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 ${estilosVariante[variante]} ${className}`}
        >
            {texto}
        </Link>
    );
}