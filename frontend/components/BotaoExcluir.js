"use client";
import { useTransition } from "react";
import { excluirReserva } from "@/app/reservas/actions";
export default function BotaoExcluir({ id, laboratorioId }) {
    const [pendente, iniciarTransicao] = useTransition();
    function confirmar() {
        if (window.confirm("Deseja realmente cancelar esta reserva?")) {
            iniciarTransicao(() => excluirReserva(id, laboratorioId));
        }
    }
    return (
        <button
            onClick={confirmar}
            disabled={pendente}
            className="text-sm font-medium text-red-600 hover:underline disabled:opacity-50"
        >
            {pendente ? "Cancelando..." : "Cancelar"}
        </button>
    );
}
