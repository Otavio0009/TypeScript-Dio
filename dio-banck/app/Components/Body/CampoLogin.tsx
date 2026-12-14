"use client";

import React from "react";

interface CamposLoginProps {
    email?: string;
    senha?: string;
    onEmailChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onSenhaChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    emailPlaceholder?: string;
    senhaPlaceholder?: string;
    className?: string;
}

export default function CamposLogin({
    email,
    senha,
    onEmailChange,
    onSenhaChange,
    emailPlaceholder = "E-mail:",
    senhaPlaceholder = "Senha:",
    className = "",
}: CamposLoginProps) {
    return (
        <div className={`flex w-full flex-col gap-3 ${className}`}>
            <input
                id="emailInput"
                type="email"
                value={email}
                onChange={onEmailChange}
                placeholder={emailPlaceholder}
                className="w-full rounded-xl border border-red-700 bg-white px-4 py-2.5 text-slate-900 outline-none focus:border-red-900"
            />

            <input
                id="passwordInput"
                type="password"
                value={senha}
                onChange={onSenhaChange}
                placeholder={senhaPlaceholder}
                className="w-full rounded-xl border border-red-700 bg-white px-4 py-2.5 text-slate-900 outline-none focus:border-red-900"
            />
        </div>
    );
}