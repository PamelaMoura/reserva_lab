import { notFound } from "next/navigation";
import ReservaForm from "@/components/ReservaForm";
import { buscarReserva, listarLaboratorios } from "@/lib/api";
import { formatarHora } from "@/lib/formatos";
import { atualizarReserva } from "../../actions";
export default async function EditarReserva({ params }) {
    const { id } = await params;
    const [reserva, laboratorios] = await Promise.all([
        buscarReserva(id),
        listarLaboratorios(),
    ]);
    if (!reserva) notFound();
    // bind "fixa" o id como primeiro argumento da Server Action
    const acao = atualizarReserva.bind(null, reserva.id);
    const valoresIniciais = {
        ...reserva,
        hora_inicio: formatarHora(reserva.hora_inicio),
        hora_fim: formatarHora(reserva.hora_fim),
    };
    return (
        <section className="mx-auto max-w-2xl">
            <h1 className="mb-6 text-2xl font-bold text-blue-900">Editar reserva</h1>
            <ReservaForm
                acao={acao}
                laboratorios={laboratorios}
                valoresIniciais={valoresIniciais}
                textoBotao="Salvar alterações"
            />
        </section>
    );
}