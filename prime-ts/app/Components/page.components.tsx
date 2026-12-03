import Body from "./Body/Body";
import Footer from "./Footer/Footer";
import Header from "./Header/Header";

export default function Pagina() {
    return (
        <div className="flex min-h-screen w-full flex-col">
            <Header />
            <main className="flex-1">
                <Body />
            </main>
            <Footer />
        </div>
    );
}