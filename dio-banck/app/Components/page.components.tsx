import Body from "./Body/Body";
import Footer from "./Footer/Footer";
import Header from "./Header/Header";

export default function Pagina() {
    return (
        <div className="flex min-h-screen w-full flex-col bg-red-200">
            <Header />

            <main className="flex flex-1 items-center justify-center px-4 py-8">
                <Body />
            </main>

            <Footer />
        </div>
    );
}