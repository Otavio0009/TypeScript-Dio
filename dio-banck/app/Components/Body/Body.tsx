export default function Body() {
    return (
        <div className="mx-auto flex w-full max-w-md flex-col items-center justify-center gap-4 rounded-2xl bg-red-100 p-6 shadow-md">
            <div className="w-full rounded-xl bg-red-300 px-4 py-2 text-center">
                <h1 className="text-2xl font-bold text-slate-900">Faça login</h1>
            </div>

            <form
                className="flex w-full flex-col items-center gap-4 rounded-2xl bg-red-50 p-6"
            >
                <div className="flex w-full flex-col gap-3">
                    <input
                        id="emailInput"
                        type="email"
                        placeholder="E-mail:"
                        className="w-full rounded-xl border border-red-700 bg-white px-4 py-2.5 text-slate-900 outline-none focus:border-red-900"
                    />
                    <input
                        id="passwordInput"
                        type="password"
                        placeholder="Senha:"
                        className="w-full rounded-xl border border-red-700 bg-white px-4 py-2.5 text-slate-900 outline-none focus:border-red-900"
                    />
                </div>

                <button
                type="submit"
                className="mt-2 w-full rounded-2xl bg-red-600 px-6 py-2.5 font-semibold text-white transition-colors hover:bg-red-700 sm:w-auto sm:min-w-40"
                >
                Entrar
                </button>
            </form>
        </div>
    );
}