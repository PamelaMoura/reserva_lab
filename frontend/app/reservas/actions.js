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

// Envia os dados para a API. Devolve null se deu certo
// ou um objeto { erros, dados } para o formulário exibir.
async function enviar(caminho, metodo, dados) {
    const resposta = await fetch(`${API_URL}${caminho}`, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados),
    });

    if (resposta.status === 400) {
        // Erros de validação do serializer: { campo: ["msg"], non_field_errors: ["msg"] }
        return { erros: await resposta.json(), dados };
    }

    if (!resposta.ok) {
        return {
            erros: { non_field_errors: ["Erro inesperado na API. Tente novamente."] },
            dados,
        };
    }

    return null;
}

export async function criarReserva(estadoAnterior, formData) {
    const dados = lerFormulario(formData);
    const falha = await enviar("/reservas/", "POST", dados);

    if (falha) return falha;

    revalidatePath(`/laboratorios/${dados.laboratorio}`);
    redirect(`/laboratorios/${dados.laboratorio}`);
}

export async function atualizarReserva(id, estadoAnterior, formData) {
    const dados = lerFormulario(formData);
    const falha = await enviar(`/reservas/${id}/`, "PUT", dados);
    if (falha) return falha;
    revalidatePath(`/laboratorios/${dados.laboratorio}`);
    redirect(`/laboratorios/${dados.laboratorio}`);
}
export async function excluirReserva(id, laboratorioId) {
    await fetch(`${API_URL}/reservas/${id}/`, { method: "DELETE" });
    revalidatePath(`/laboratorios/${laboratorioId}`);
}
