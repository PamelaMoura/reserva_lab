import ReservaForm from "@/components/ReservaForm";
import { listarLaboratorios } from "@/lib/api";
import { criarReserva } from "../actions";
export default async function NovaReserva({ searchParams }) {
    const { laboratorio } = await searchParams;
    const laboratorios = await listarLaboratorios();
    const valoresIniciais = {
        laboratorio: laboratorio ?? "",
        responsavel: "",
        finalidade: "",
        data: "",
        hora_inicio: "",
        hora_fim: "",
    };
    return (
        <section className="mx-auto max-w-2xl">
            <h1 className="mb-6 text-2xl font-bold text-blue-900">Nova reserva</h1>
            <ReservaForm
                acao={criarReserva}
                laboratorios={laboratorios}
                valoresIniciais={valoresIniciais}
                textoBotao="Reservar"
            />
        </section>
    );
}