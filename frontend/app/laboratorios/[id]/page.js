import Link from "next/link";
import Form from "next/form";
import BotaoExcluir from "@/components/BotaoExcluir";
import { notFound } from "next/navigation";
import { buscarLaboratorio, listarReservas } from "@/lib/api";
import { formatarData, formatarHora } from "@/lib/formatos";

export default async function AgendaLaboratorio({ params, searchParams }) {
    const { id } = await params;
    const { data } = await searchParams;

    // As duas requisições começam juntas (em paralelo)
    const [laboratorio, reservas] = await Promise.all([
        buscarLaboratorio(id),
        listarReservas({ laboratorio: id, data }),
    ]);

    if (!laboratorio) notFound();

    // Agrupa as reservas por data: { "2026-12-10": [...], "2026-12-11": [...] }
    const porData = {};
    for (const reserva of reservas) {
        porData[reserva.data] ??= [];
        porData[reserva.data].push(reserva);
    }

    return (
        <section>
            <Link href="/" className="text-sm text-blue-700 hover:underline">
                ← Laboratórios
            </Link>

            <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-blue-900">{laboratorio.nome}</h1>
                    <p className="text-slate-600">
                        Bloco {laboratorio.bloco} · {laboratorio.capacidade} lugares
                    </p>
                </div>
                <Link
                    href={`/reservas/nova?laboratorio=${laboratorio.id}`}
                    className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
                >
                    + Nova reserva
                </Link>
            </div>

            {/* Formulário GET: o filtro vira ?data=... na URL */}
            <Form
                action={`/laboratorios/${laboratorio.id}`}
                className="mt-6 flex flex-wrap items-center gap-2"
            >
                <input
                    type="date"
                    name="data"
                    defaultValue={data}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                />
                <button className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm hover:bg-slate-100">
                    Filtrar
                </button>
                {data && (
                    <Link
                        href={`/laboratorios/${laboratorio.id}`}
                        className="text-sm text-slate-600 hover:underline"
                    >
                        Limpar filtro
                    </Link>
                )}
            </Form>

            {reservas.length === 0 ? (
                <p className="mt-8 rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                    Nenhuma reserva encontrada.
                </p>
            ) : (
                <div className="mt-6 space-y-6">
                    {Object.entries(porData).map(([dia, reservasDoDia]) => (
                        <div key={dia}>
                            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                                {formatarData(dia)}
                            </h2>
                            <ul className="mt-2 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
                                {reservasDoDia.map((reserva) => (
                                    <li
                                        key={reserva.id}
                                        className="flex flex-wrap items-center gap-4 p-4"
                                    >
                                        <span className="rounded-md bg-blue-50 px-2 py-1 font-mono text-sm font-semibold text-blue-800">
                                            {formatarHora(reserva.hora_inicio)}–{formatarHora(reserva.hora_fim)}
                                        </span>
                                        <div className="flex-1">
                                            <p className="font-medium">{reserva.finalidade}</p>
                                            <p className="text-sm text-slate-500">{reserva.responsavel}</p>
                                        </div>
                                        <Link
                                            href={`/reservas/${reserva.id}/editar`}
                                            className="text-sm font-medium text-blue-700 hover:underline"
                                        >
                                            Editar
                                        </Link>
                                        <BotaoExcluir id={reserva.id} laboratorioId={laboratorio.id} />
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}