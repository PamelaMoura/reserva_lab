"use server";
// Server Actions: funções que rodam no servidor do Next.js e são chamadas
// diretamente pelos formulários. Elas repassam os dados para a API Django.
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
const API_URL = process.env.API_URL ?? "http://127.0.0.1:8000/api";
function lerFormulario(formData) {
    return {
        laboratorio: formData.get("laboratorio"),
        responsavel: formData.get("responsavel"),
        finalidade: formData.get("finalidade"),
        data: formData.get("data"),
        hora_inicio: formData.get("hora_inicio"),
        hora_fim: formData.get("hora_fim"),
    };
}
export async function criarReserva(estadoAnterior, formData) {
    const dados = lerFormulario(formData);
    await fetch(`${API_URL}/reservas/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados),
    });
    revalidatePath(`/laboratorios/${dados.laboratorio}`);
    redirect(`/laboratorios/${dados.laboratorio}`);
}
