"use client";

import Link from "next/link";
import { useActionState } from "react";

function Campo({ rotulo, nome, erros, children }) {
    return (
        <div>
            <label htmlFor={nome} className="block text-sm font-medium text-slate-700">
                {rotulo}
            </label>
            {children}
            {erros?.[nome] && (
                <p className="mt-1 text-sm text-red-600">{erros[nome][0]}</p>
            )}
        </div>
    );
}

const estiloInput =
    "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none";

export default function ReservaForm({
    acao,
    laboratorios,
    valoresIniciais,
    textoBotao,
}) {
    // estado = o que a Server Action devolveu na última tentativa (null no início)
    const [estado, formAction, pendente] = useActionState(acao, null);
    const erros = estado?.erros;
    const valores = estado?.dados ?? valoresIniciais;

    return (
        <form
            action={formAction}
            className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        >
            {erros?.non_field_errors && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    {erros.non_field_errors[0]}
                </div>
            )}

            <Campo rotulo="Laboratório" nome="laboratorio" erros={erros}>
                <select
                    id="laboratorio"
                    name="laboratorio"
                    defaultValue={valores.laboratorio}
                    className={estiloInput}
                    required
                >
                    <option value="">Selecione...</option>
                    {laboratorios.map((lab) => (
                        <option key={lab.id} value={lab.id}>
                            {lab.nome}
                        </option>
                    ))}
                </select>
            </Campo>

            <Campo rotulo="Responsável" nome="responsavel" erros={erros}>
                <input
                    id="responsavel"
                    name="responsavel"
                    defaultValue={valores.responsavel}
                    className={estiloInput}
                    required
                />
            </Campo>

            <Campo rotulo="Finalidade" nome="finalidade" erros={erros}>
                <input
                    id="finalidade"
                    name="finalidade"
                    defaultValue={valores.finalidade}
                    className={estiloInput}
                    required
                />
            </Campo>

            <div className="grid gap-4 sm:grid-cols-3">
                <Campo rotulo="Data" nome="data" erros={erros}>
                    <input
                        id="data"
                        name="data"
                        type="date"
                        defaultValue={valores.data}
                        className={estiloInput}
                        required
                    />
                </Campo>

                <Campo rotulo="Início" nome="hora_inicio" erros={erros}>
                    <input
                        id="hora_inicio"
                        name="hora_inicio"
                        type="time"
                        defaultValue={valores.hora_inicio}
                        className={estiloInput}
                        required
                    />
                </Campo>

                <Campo rotulo="Fim" nome="hora_fim" erros={erros}>
                    <input
                        id="hora_fim"
                        name="hora_fim"
                        type="time"
                        defaultValue={valores.hora_fim}
                        className={estiloInput}
                        required
                    />
                </Campo>
            </div>

            <div className="flex items-center gap-4 pt-2">
                <button
                    type="submit"
                    disabled={pendente}
                    className="rounded-lg bg-blue-700 px-5 py-2 font-medium text-white hover:bg-blue-800 disabled:opacity-50"
                >
                    {pendente ? "Salvando..." : textoBotao}
                </button>
                <Link href="/" className="text-sm text-slate-600 hover:underline">
                    Cancelar
                </Link>
            </div>
        </form>
    );
}