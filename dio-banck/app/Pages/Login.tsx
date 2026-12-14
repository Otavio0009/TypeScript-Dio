"use client";

import { useState } from "react";
import Cadastro from "@/app/Pages/Cadastro";
import Button from "../Components/Body/Button";
import LinkAnchor from "../Components/Body/Link";
import CamposLogin from "../Components/Body/CampoLogin";

export default function Login() {
    const [mostrarCadastro, setMostrarCadastro] = useState(false);
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    if (mostrarCadastro) {
        return <Cadastro />;
    }

    return (
        <div className="mx-auto flex w-full max-w-md flex-col items-center justify-center gap-4 rounded-2xl bg-red-100 p-6 shadow-md">
            <div className="w-full rounded-xl bg-red-300 px-4 py-2 text-center">
                <h1 className="text-2xl font-bold text-slate-900">Faça login</h1>
            </div>
            <form
                className="flex w-full flex-col items-center gap-4 rounded-2xl bg-red-50 p-6"
            >
                <CamposLogin 
                email={email}
                senha={senha}
                onEmailChange={(e) => setEmail(e.target.value)}
                onSenhaChange={(e) => setSenha(e.target.value)}
                />
                <Button texto="Entrar" href="" variante="primario" />
                <LinkAnchor
                    texto="Cadastre-se"
                    href="#cadastro"
                    variante="padrao"
                    className="w-full text-center"
                    onClick={(e) => {
                        e.preventDefault();
                        setMostrarCadastro(true);
                    }}
                />
            </form>
        </div>
    );
}