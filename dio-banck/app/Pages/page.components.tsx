import Footer from "../Components/Footer/Footer";
import Header from "../Components/Header/Title";
import Login from "./Login";

export default function Pagina() {
    return (
        <div className="flex min-h-screen w-full flex-col bg-red-200">
            <Header />

            <main className="flex flex-1 items-center justify-center px-4 py-8">
                <Login/>
            </main>

            <Footer />
        </div>
    );
}