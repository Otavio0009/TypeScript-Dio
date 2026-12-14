export default function Footer() {
    return (
        <footer className="Footer">
            <p className="text-center sm:text-left">
                © 2026 — Primeiros passos com TypeScript e React!
            </p>

            <nav className="flex items-center gap-4">
                <a href="#topo" className="transition-colors hover:text-red-200">
                    Topo
                </a>
                <a href="#sobre" className="transition-colors hover:text-red-200">
                    Sobre
                </a>
                <a href="#contato" className="transition-colors hover:text-red-200">
                    Contato
                </a>
            </nav>
        </footer>
    );
}